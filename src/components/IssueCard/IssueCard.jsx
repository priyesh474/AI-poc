import { ChevronRight } from "lucide-react";
import { SEVERITY } from "../../constants";
import "./IssueCard.css";

export default function IssueCard({ issue, isOpen, onToggle, delay = 0 }) {
  const meta = SEVERITY[issue.severity] || SEVERITY.low;
  const Icon = meta.Icon;

  return (
    <button
      type="button"
      className={`issue-card issue-card--${meta.cssVar}`}
      style={{ animationDelay: `${delay}ms` }}
      onClick={onToggle}
    >
      <div className="issue-card__row">
        <div className={`issue-card__icon issue-card__icon--${meta.cssVar}`}>
          <Icon size={14} />
        </div>

        <div className="issue-card__body">
          <div className="issue-card__heading">
            <span className="issue-card__title">{issue.title}</span>
            {issue.line != null && (
              <span className="issue-card__line">line {issue.line}</span>
            )}
          </div>
          <div className="issue-card__description">{issue.description}</div>

          {isOpen && (
            <div className="issue-card__suggestion">
              <div className={`issue-card__suggestion-label issue-card__suggestion-label--${meta.cssVar}`}>
                Suggested fix
              </div>
              {issue.suggestion}
            </div>
          )}
        </div>

        <ChevronRight
          size={15}
          className={`issue-card__chevron ${isOpen ? "is-open" : ""}`}
        />
      </div>
    </button>
  );
}
