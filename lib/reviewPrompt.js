// Shared between the local Express server and both serverless function
// variants (Vercel / Netlify), so the prompt and API call only live in one place.

export function buildSystemPrompt(language) {
  return `You are a precise, senior code reviewer. You will be given a ${language} code snippet.
Respond with ONLY a JSON object, no markdown fences, no preamble, matching exactly this shape:
{
  "score": <integer 0-100, overall code health>,
  "summary": "<2-3 sentence plain-English summary of the code's condition>",
  "issues": [
    {
      "line": <integer line number this issue starts at, or null if it applies to the whole file>,
      "severity": "high" | "medium" | "low",
      "title": "<short 3-6 word issue name>",
      "description": "<1-2 sentence explanation of the problem, plain terms>",
      "suggestion": "<1-2 sentence concrete fix, or a short corrected code snippet>"
    }
  ]
}
Order issues by severity, high first. Include at most 8 issues, the most important ones. If the code is genuinely clean, return an empty issues array and say so in the summary.`;
}

export async function callAnthropicReview(code, language, apiKey) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      system: buildSystemPrompt(language || "JavaScript"),
      messages: [{ role: "user", content: code }],
    }),
  });

  if (!response.ok) {
    const errBody = await response.text();
    throw new Error(`Anthropic API error: ${errBody}`);
  }

  const data = await response.json();
  const textBlock = (data.content || []).find((b) => b.type === "text");
  const raw = (textBlock?.text || "").trim();
  const cleaned = raw.replace(/^```json\s*|^```\s*|```$/g, "").trim();
  return JSON.parse(cleaned);
}
