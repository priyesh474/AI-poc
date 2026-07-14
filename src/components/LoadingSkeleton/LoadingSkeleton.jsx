import "./LoadingSkeleton.css";

export default function LoadingSkeleton() {
  return (
    <div className="loading-skeleton">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="loading-skeleton__bar"
          style={{ opacity: 0.5 + i * 0.1 }}
        />
      ))}
    </div>
  );
}
