import { useState, useCallback } from "react";
import { requestCodeReview } from "../services/reviewService";

export function useCodeReview() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const runReview = useCallback(async (code, language) => {
    if (!code.trim()) {
      setError("Paste some code first — there's nothing to review yet.");
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);

    try {
      const data = await requestCodeReview(code, language);
      setResult(data);
    } catch (e) {
      setError("The review didn't come back cleanly. Try again in a moment.");
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError("");
  }, []);

  return { loading, error, result, runReview, reset };
}
