import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { callAnthropicReview } from "../lib/reviewPrompt.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

const PORT = process.env.PORT || 8787;
const API_KEY = process.env.ANTHROPIC_API_KEY;

app.post("/api/review", async (req, res) => {
  const { code, language } = req.body || {};

  if (!code || typeof code !== "string" || !code.trim()) {
    return res.status(400).json({ error: "No code was provided." });
  }
  if (!API_KEY) {
    return res.status(500).json({
      error: "Server is missing ANTHROPIC_API_KEY. Copy .env.example to .env and add your key.",
    });
  }

  try {
    const parsed = await callAnthropicReview(code, language, API_KEY);
    return res.json(parsed);
  } catch (err) {
    console.error("Review request failed:", err);
    return res.status(502).json({ error: "The review came back in an unexpected format, or the service failed to respond." });
  }
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`Second Read server running on http://localhost:${PORT}`);
});
