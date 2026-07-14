import "./ScoreBadge.css";

function scoreTone(score) {
  if (score >= 80) return "teal";
  if (score >= 50) return "amber";
  return "coral";
}

export default function ScoreBadge({ score }) {
  const tone = scoreTone(score);
  return (
    <div className={`score-badge score-badge--${tone}`} title="Overall code health">
      {score}
    </div>
  );
}
