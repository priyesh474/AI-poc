/**
 * Talks to the local backend proxy (see /server), which in turn calls the
 * Anthropic API. Keeping the API key on the server avoids exposing it in
 * the browser and avoids CORS issues when calling api.anthropic.com directly.
 */
export async function requestCodeReview(code, language) {
  const response = await fetch("/api/review", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code, language }),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || "The review service did not respond.");
  }

  return response.json(); // { score, summary, issues: [...] }
}
