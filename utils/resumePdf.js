import { createHash, createSign } from "crypto";
import { GridFSBucket, ObjectId } from "mongodb";
import { Readable } from "stream";
import { pipeline } from "stream/promises";
import { connectToDatabase, fetchFolders } from "./mongodb";

const RESUME_ID = "active-resume";
const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";
const DRIVE_API = "https://www.googleapis.com/drive/v3/files";
const globalForResume = globalThis;

function getGoogleCredentials() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!email || !privateKey) {
    throw new Error("Set GOOGLE_SERVICE_ACCOUNT_EMAIL and GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY.");
  }
  return { email, privateKey };
}

async function getGoogleAccessToken() {
  const { email, privateKey } = getGoogleCredentials();
  const now = Math.floor(Date.now() / 1000);
  const encode = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const unsigned = `${encode({ alg: "RS256", typ: "JWT" })}.${encode({
    iss: email,
    scope: "https://www.googleapis.com/auth/drive.readonly",
    aud: GOOGLE_TOKEN_URL,
    iat: now,
    exp: now + 3600,
  })}`;
  const signer = createSign("RSA-SHA256");
  signer.update(unsigned);
  signer.end();
  const assertion = `${unsigned}.${signer.sign(privateKey, "base64url")}`;
  const response = await fetch(GOOGLE_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });
  if (!response.ok) throw new Error(`Google token request failed (${response.status}).`);
  return (await response.json()).access_token;
}

async function findResumeSlides() {
  const folders = await fetchFolders();
  for (const folder of folders) {
    for (const file of folder.files || []) {
      if (!/resume|cv/i.test(`${folder.name || ""} ${file.name || ""} ${file.title || ""}`)) continue;
      let url;
      try {
        url = new URL(file.fileUrl);
      } catch {
        continue;
      }
      if (url.hostname !== "docs.google.com") continue;
      const id = url.pathname.match(/\/presentation\/d\/([a-zA-Z0-9_-]+)/)?.[1];
      if (id) return { id, name: file.name || "resume.pdf" };
    }
  }
  throw new Error("No Google Slides resume fileUrl was found in MongoDB folders.");
}

async function getResumeFileRecord(db) {
  return db.collection("resumePdfMetadata").findOne({ _id: RESUME_ID });
}

export async function syncResumePdf() {
  const [{ db }, slides] = await Promise.all([
    connectToDatabase(),
    findResumeSlides(),
  ]);
  const hasGoogleCredentials = Boolean(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL ||
    process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY
  );
  const accessToken = hasGoogleCredentials ? await getGoogleAccessToken() : null;
  const bucket = new GridFSBucket(db, { bucketName: "resumePdfs" });
  const metadata = db.collection("resumePdfMetadata");
  const record = await getResumeFileRecord(db);

  // Local development can bootstrap from a publicly viewable Slides URL. Once
  // saved, it reuses that PDF; authenticated Vercel Cron checks revisions.
  if (!accessToken && record?.activeFileId) {
    return { updated: false, sourceVersion: record.sourceVersion };
  }

  let sourceVersion;
  let sourceModifiedTime = null;
  let exportUrl = `https://docs.google.com/presentation/d/${encodeURIComponent(slides.id)}/export/pdf`;
  let headers = {};

  if (accessToken) {
    headers = { Authorization: `Bearer ${accessToken}` };
    const metadataResponse = await fetch(
      `${DRIVE_API}/${encodeURIComponent(slides.id)}?fields=id,mimeType,modifiedTime,version`,
      { headers }
    );
    if (!metadataResponse.ok) throw new Error(`Google Drive metadata request failed (${metadataResponse.status}).`);
    const slidesMetadata = await metadataResponse.json();
    if (slidesMetadata.mimeType !== "application/vnd.google-apps.presentation") {
      throw new Error("The resume fileUrl does not point to a Google Slides presentation.");
    }

    sourceVersion = slidesMetadata.version;
    sourceModifiedTime = slidesMetadata.modifiedTime;
    if (
      record?.activeFileId &&
      record.sourceFileId === slides.id &&
      record.sourceVersion === sourceVersion
    ) {
      await metadata.updateOne({ _id: RESUME_ID }, { $set: { checkedAt: new Date() } });
      return { updated: false, sourceVersion };
    }
    exportUrl = `${DRIVE_API}/${encodeURIComponent(slides.id)}/export?mimeType=application%2Fpdf`;
  }

  const exportResponse = await fetch(exportUrl, { headers });
  if (!exportResponse.ok) throw new Error(`Google Slides PDF export failed (${exportResponse.status}).`);
  const pdfBytes = Buffer.from(await exportResponse.arrayBuffer());
  if (pdfBytes.subarray(0, 5).toString() !== "%PDF-") throw new Error("Google returned an invalid PDF export.");
  if (!sourceVersion) {
    sourceVersion = `sha256:${createHash("sha256").update(pdfBytes).digest("hex")}`;
  }

  const upload = bucket.openUploadStream("resume.pdf", {
    contentType: "application/pdf",
    metadata: { sourceFileId: slides.id, sourceVersion },
  });
  await pipeline(Readable.from([pdfBytes]), upload);

  const oldFileId = record?.activeFileId;
  try {
    await metadata.updateOne(
      { _id: RESUME_ID },
      {
        $set: {
          activeFileId: upload.id,
          sourceFileId: slides.id,
          sourceVersion,
          sourceModifiedTime,
          checkedAt: new Date(),
          fileName: slides.name,
        },
      },
      { upsert: true }
    );
  } catch (error) {
    await bucket.delete(upload.id).catch(() => {});
    throw error;
  }

  if (oldFileId && oldFileId.toString() !== upload.id.toString()) {
    await bucket.delete(new ObjectId(oldFileId)).catch((error) => {
      console.warn("Could not remove the previous resume PDF from GridFS:", error);
    });
  }

  return { updated: true, sourceVersion };
}

export async function ensureResumePdf() {
  if (!globalForResume._resumePdfBootstrap) {
    globalForResume._resumePdfBootstrap = (async () => {
      const { db } = await connectToDatabase();
      const record = await getResumeFileRecord(db);
      if (record?.activeFileId) return { updated: false };
      return syncResumePdf();
    })().finally(() => {
      globalForResume._resumePdfBootstrap = null;
    });
  }
  return globalForResume._resumePdfBootstrap;
}

export async function streamSavedResumePdf(res) {
  const { db } = await connectToDatabase();
  const record = await getResumeFileRecord(db);
  if (!record?.activeFileId) return false;

  const bucket = new GridFSBucket(db, { bucketName: "resumePdfs" });
  const fileId = new ObjectId(record.activeFileId);
  const file = await db.collection("resumePdfs.files").findOne({ _id: fileId });
  if (!file) return false;

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", 'inline; filename="resume.pdf"');
  res.setHeader("Cache-Control", "public, max-age=60, stale-while-revalidate=300");
  res.setHeader("ETag", `"${file._id.toString()}-${file.length}"`);
  res.setHeader("Last-Modified", file.uploadDate.toUTCString());
  res.setHeader("Content-Length", file.length);
  const downloadStream = bucket.openDownloadStream(fileId);
  downloadStream.on("error", (error) => {
    console.error("Could not stream the saved resume PDF:", error);
    res.destroy(error);
  });
  return downloadStream.pipe(res);
}
