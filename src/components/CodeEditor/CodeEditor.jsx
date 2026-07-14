import { useRef, useCallback } from "react";
import { Sparkles, Loader2, Wand2 } from "lucide-react";
import { SAMPLE_CODE } from "../../constants";
import "./CodeEditor.css";

export default function CodeEditor({
  code,
  onCodeChange,
  language,
  loading,
  error,
  onReview,
}) {
  const gutterRef = useRef(null);
  const textareaRef = useRef(null);

  const lineCount = Math.max(code.split("\n").length, 1);

  const syncScroll = useCallback(() => {
    if (gutterRef.current && textareaRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  }, []);

  return (
    <div className="editor">
      <div className="editor__toolbar">
        <div className="editor__dots">
          <span className="editor__dot editor__dot--coral" />
          <span className="editor__dot editor__dot--amber" />
          <span className="editor__dot editor__dot--teal" />
        </div>
        <button
          type="button"
          className="editor__sample-btn"
          onClick={() => onCodeChange(SAMPLE_CODE)}
        >
          <Wand2 size={13} /> Load sample
        </button>
      </div>

      <div className="editor__body">
        <div ref={gutterRef} className="editor__gutter scroll">
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <textarea
          ref={textareaRef}
          className="editor__textarea scroll"
          value={code}
          onChange={(e) => onCodeChange(e.target.value)}
          onScroll={syncScroll}
          placeholder={`Paste your ${language} code here...`}
          spellCheck={false}
        />
      </div>

      <div className="editor__footer">
        <button
          type="button"
          className="editor__review-btn"
          onClick={onReview}
          disabled={loading}
        >
          {loading ? (
            <Loader2 size={16} className="editor__spin" />
          ) : (
            <Sparkles size={16} />
          )}
          {loading ? "Reading through it..." : "Review this code"}
        </button>
        {error && <div className="editor__error">{error}</div>}
      </div>
    </div>
  );
}
