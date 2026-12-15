import { ensureResumePdf, streamSavedResumePdf } from "@/utils/resumePdf";

export const config = { api: { responseLimit: false } };

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).end("Method not allowed");
  }

  try {
    let stream = await streamSavedResumePdf(res);
    if (!stream) {
      await ensureResumePdf();
      stream = await streamSavedResumePdf(res);
    }
    if (!stream) return res.status(404).json({ error: "The saved resume PDF is not ready yet." });
    return stream;
  } catch (error) {
    console.error("Unable to export the resume PDF:", error);
    return res.status(503).json({
      error: "Resume preview is temporarily unavailable.",
      ...(process.env.NODE_ENV === "development" ? { details: error.message } : {}),
    });
  }
}
