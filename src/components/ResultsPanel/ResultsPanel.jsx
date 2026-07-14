import { useMemo, useState } from "react";
import ScoreBadge from "../ScoreBadge/ScoreBadge";
import SeverityFilter from "../SeverityFilter/SeverityFilter";
import IssueCard from "../IssueCard/IssueCard";
import LoadingSkeleton from "../LoadingSkeleton/LoadingSkeleton";
import { AwaitingReviewState, CleanPassState } from "../EmptyState/EmptyState";
import "./ResultsPanel.css";

export default function ResultsPanel({ loading, result }) {
  const [filter, setFilter] = useState("all");
  const [openIndex, setOpenIndex] = useState(null);

  const issues = result?.issues || [];

  const counts = useMemo(() => {
    const c = { high: 0, medium: 0, low: 0 };
    issues.forEach((i) => {
      if (c[i.severity] !== undefined) c[i.severity]++;
    });
    return c;
  }, [issues]);

  const filteredIssues =
    filter === "all" ? issues : issues.filter((i) => i.severity === filter);

  return (
    <div className="results-panel">
      <div className="results-panel__header">
        <div className="results-panel__title-row">
          <div className="results-panel__eyebrow">REVIEW NOTES</div>
          {result && <ScoreBadge score={result.score} />}
        </div>

        {result && (
          <>
            <p className="results-panel__summary">{result.summary}</p>
            <SeverityFilter
              active={filter}
              onChange={setFilter}
              counts={counts}
              total={issues.length}
            />
          </>
        )}
      </div>

      <div className="results-panel__body scroll">
        {!result && !loading && <AwaitingReviewState />}
        {loading && <LoadingSkeleton />}
        {result && issues.length === 0 && <CleanPassState />}

        <div className="results-panel__list">
          {filteredIssues.map((issue, idx) => (
            <IssueCard
              key={idx}
              issue={issue}
              isOpen={openIndex === idx}
              onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
              delay={idx * 40}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
