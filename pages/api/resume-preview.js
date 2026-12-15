import { syncResumePdf, streamSavedResumePreview } from "@/utils/resumePdf";

export const config = { api: { responseLimit: false } };

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).end("Method not allowed");
  }

  try {
    try {
      await syncResumePdf();
    } catch (error) {
      console.warn("Resume update check failed; serving the saved preview:", error);
    }

    let stream = await streamSavedResumePreview(req, res);
    if (!stream) {
      await syncResumePdf();
      stream = await streamSavedResumePreview(req, res);
    }
    if (!stream) {
      return res.status(404).json({ error: "The saved resume preview is not ready yet." });
    }
    return stream;
  } catch (error) {
    console.error("Unable to load the saved resume preview:", error);
    return res.status(503).json({
      error: "Resume preview is temporarily unavailable.",
      ...(process.env.NODE_ENV === "development" ? { details: error.message } : {}),
    });
  }
}
