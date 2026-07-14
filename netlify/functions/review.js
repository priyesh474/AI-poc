import { callAnthropicReview } from "../../lib/reviewPrompt.js";

// Deployed as /.netlify/functions/review — netlify.toml redirects
// /api/review to this, so the frontend's fetch("/api/review") just works.
// Set ANTHROPIC_API_KEY in Netlify → Site configuration → Environment variables.
export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Method not allowed" }) };
  }

  let body;
  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: "Invalid request body." }) };
  }

  const { code, language } = body;

  if (!code || typeof code !== "string" || !code.trim()) {
    return { statusCode: 400, body: JSON.stringify({ error: "No code was provided." }) };
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "Missing ANTHROPIC_API_KEY. Add it under Site configuration → Environment variables.",
      }),
    };
  }

  try {
    const parsed = await callAnthropicReview(code, language, apiKey);
    return { statusCode: 200, body: JSON.stringify(parsed) };
  } catch (err) {
    console.error("Review request failed:", err);
    return {
      statusCode: 502,
      body: JSON.stringify({
        error: "The review came back in an unexpected format, or the service failed to respond.",
      }),
    };
  }
}
