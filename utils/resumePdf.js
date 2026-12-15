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
  if (!globalForResume._resumePdfSync) {
    globalForResume._resumePdfSync = runResumePdfSync().finally(() => {
      globalForResume._resumePdfSync = null;
    });
  }
  return globalForResume._resumePdfSync;
}

async function runResumePdfSync() {
  const [{ db }, slides] = await Promise.all([
    connectToDatabase(),
    findResumeSlides(),
  ]);
  const hasGoogleCredentials = Boolean(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL ||
    process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY
  );
  const accessToken = hasGoogleCredentials ? await getGoogleAccessToken() : null;
  const pdfBucket = new GridFSBucket(db, { bucketName: "resumePdfs" });
  const previewBucket = new GridFSBucket(db, { bucketName: "resumePreviews" });
  const metadata = db.collection("resumePdfMetadata");
  const record = await getResumeFileRecord(db);
  const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : {};
  const hasStoredPdf = record?.activeFileId
    ? await db.collection("resumePdfs.files").findOne({
      _id: new ObjectId(record.activeFileId),
    })
    : null;
  const hasStoredPreview = record?.activePreviewId
    ? await db.collection("resumePreviews.files").findOne({
      _id: new ObjectId(record.activePreviewId),
    })
    : null;

  // Local development can bootstrap from publicly viewable Slides. Once both
  // assets are saved, it reuses them; authenticated Vercel Cron checks revisions.
  if (
    !accessToken &&
    record?.activeFileId &&
    record.sourceFileId === slides.id &&
    hasStoredPdf &&
    hasStoredPreview
  ) {
    return { updated: false, sourceVersion: record.sourceVersion };
  }

  let sourceVersion;
  let sourceModifiedTime = null;
  let exportUrl = `https://docs.google.com/presentation/d/${encodeURIComponent(slides.id)}/export/pdf`;

  if (accessToken) {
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
      hasStoredPdf &&
      record.sourceFileId === slides.id &&
      record.sourceVersion === sourceVersion
    ) {
      await metadata.updateOne({ _id: RESUME_ID }, { $set: { checkedAt: new Date() } });
      if (hasStoredPreview) return { updated: false, sourceVersion };

      await storeResumePreview({
        metadata,
        previewBucket,
        record,
        slidesId: slides.id,
        sourceVersion,
        headers,
      });
      return { updated: false, previewUpdated: true, sourceVersion };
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

  const previewBytes = await exportResumePreview(slides.id, headers);
  const pdfId = await uploadGridFsFile(pdfBucket, "resume.pdf", "application/pdf", pdfBytes, {
    sourceFileId: slides.id,
    sourceVersion,
  });
  let previewId;
  try {
    previewId = await uploadGridFsFile(
      previewBucket,
      "resume-preview.png",
      "image/png",
      previewBytes,
      { sourceFileId: slides.id, sourceVersion }
    );
    await metadata.updateOne(
      { _id: RESUME_ID },
      {
        $set: {
          activeFileId: pdfId,
          activePreviewId: previewId,
          sourceFileId: slides.id,
          sourceVersion,
          previewSourceVersion: sourceVersion,
          sourceModifiedTime,
          checkedAt: new Date(),
          fileName: slides.name,
        },
      },
      { upsert: true }
    );
  } catch (error) {
    await pdfBucket.delete(pdfId).catch(() => {});
    if (previewId) await previewBucket.delete(previewId).catch(() => {});
    throw error;
  }

  if (record?.activeFileId && record.activeFileId.toString() !== pdfId.toString()) {
    await pdfBucket.delete(new ObjectId(record.activeFileId)).catch((error) => {
      console.warn("Could not remove the previous resume PDF from GridFS:", error);
    });
  }
  if (record?.activePreviewId && record.activePreviewId.toString() !== previewId.toString()) {
    await previewBucket.delete(new ObjectId(record.activePreviewId)).catch((error) => {
      console.warn("Could not remove the previous resume preview from GridFS:", error);
    });
  }

  return { updated: true, sourceVersion };
}

async function exportResumePreview(slidesId, headers) {
  const encodedId = encodeURIComponent(slidesId);
  const url = `https://docs.google.com/presentation/d/${encodedId}/export/png?id=${encodedId}`;
  const response = await fetch(url, { headers });
  if (!response.ok) {
    throw new Error(`Google Slides first-page image export failed (${response.status}).`);
  }
  const imageBytes = Buffer.from(await response.arrayBuffer());
  const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (!imageBytes.subarray(0, pngSignature.length).equals(pngSignature)) {
    throw new Error("Google returned an invalid first-page image export.");
  }
  return imageBytes;
}

async function uploadGridFsFile(bucket, filename, contentType, bytes, metadata) {
  const upload = bucket.openUploadStream(filename, { contentType, metadata });
  try {
    await pipeline(Readable.from([bytes]), upload);
    return upload.id;
  } catch (error) {
    await bucket.delete(upload.id).catch(() => {});
    throw error;
  }
}

async function storeResumePreview({
  metadata,
  previewBucket,
  record,
  slidesId,
  sourceVersion,
  headers,
}) {
  const bytes = await exportResumePreview(slidesId, headers);
  const previewId = await uploadGridFsFile(
    previewBucket,
    "resume-preview.png",
    "image/png",
    bytes,
    { sourceFileId: slidesId, sourceVersion }
  );

  try {
    await metadata.updateOne(
      { _id: RESUME_ID },
      {
        $set: {
          activePreviewId: previewId,
          previewSourceVersion: sourceVersion,
          checkedAt: new Date(),
        },
      }
    );
  } catch (error) {
    await previewBucket.delete(previewId).catch(() => {});
    throw error;
  }

  if (record?.activePreviewId) {
    await previewBucket.delete(new ObjectId(record.activePreviewId)).catch((error) => {
      console.warn("Could not remove the previous resume preview from GridFS:", error);
    });
  }
  return previewId;
}

export async function ensureResumePdf() {
  if (!globalForResume._resumePdfBootstrap) {
    globalForResume._resumePdfBootstrap = (async () => {
      const { db } = await connectToDatabase();
      const record = await getResumeFileRecord(db);
      const hasSavedPdf = record?.activeFileId
        ? await db.collection("resumePdfs.files").findOne({
          _id: new ObjectId(record.activeFileId),
        })
        : null;
      const hasSavedPreview = record?.activePreviewId
        ? await db.collection("resumePreviews.files").findOne({
          _id: new ObjectId(record.activePreviewId),
        })
        : null;
      if (hasSavedPdf && hasSavedPreview) return { updated: false };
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

export async function streamSavedResumePreview(req, res) {
  const { db } = await connectToDatabase();
  const record = await getResumeFileRecord(db);
  if (!record?.activePreviewId) return false;

  const bucket = new GridFSBucket(db, { bucketName: "resumePreviews" });
  const fileId = new ObjectId(record.activePreviewId);
  const file = await db.collection("resumePreviews.files").findOne({ _id: fileId });
  if (!file) {
    await db.collection("resumePdfMetadata").updateOne(
      { _id: RESUME_ID },
      { $unset: { activePreviewId: "", previewSourceVersion: "" } }
    );
    return false;
  }

  res.setHeader("Content-Type", "image/png");
  res.setHeader("Content-Disposition", 'inline; filename="resume-preview.png"');
  res.setHeader("Cache-Control", "public, no-cache, must-revalidate");
  const etag = `"${file._id.toString()}-${file.length}"`;
  res.setHeader("ETag", etag);
  res.setHeader("Last-Modified", file.uploadDate.toUTCString());
  if (req.headers["if-none-match"]?.split(",").map((value) => value.trim()).includes(etag)) {
    res.statusCode = 304;
    return res.end();
  }
  res.setHeader("Content-Length", file.length);
  const downloadStream = bucket.openDownloadStream(fileId);
  downloadStream.on("error", (error) => {
    console.error("Could not stream the saved resume preview:", error);
    res.destroy(error);
  });
  return downloadStream.pipe(res);
}
