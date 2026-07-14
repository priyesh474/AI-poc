import { callAnthropicReview } from "../lib/reviewPrompt.js";

// Vercel automatically deploys this as POST /api/review — no extra config needed.
// Set ANTHROPIC_API_KEY in your Vercel project's Environment Variables.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { code, language } = req.body || {};

  if (!code || typeof code !== "string" || !code.trim()) {
    return res.status(400).json({ error: "No code was provided." });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "Missing ANTHROPIC_API_KEY. Add it under Vercel → Project → Settings → Environment Variables.",
    });
  }

  try {
    const parsed = await callAnthropicReview(code, language, apiKey);
    return res.status(200).json(parsed);
  } catch (err) {
    console.error("Review request failed:", err);
    return res.status(502).json({
      error: "The review came back in an unexpected format, or the service failed to respond.",
    });
  }
}
