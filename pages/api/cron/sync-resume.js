import { syncResumePdf } from "@/utils/resumePdf";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret || req.headers.authorization !== `Bearer ${cronSecret}`) {
    return res.status(401).json({ error: "Unauthorized." });
  }

  try {
    const result = await syncResumePdf();
    return res.status(200).json(result);
  } catch (error) {
    console.error("Resume sync cron failed:", error);
    return res.status(500).json({ error: "Resume sync failed." });
  }
}
