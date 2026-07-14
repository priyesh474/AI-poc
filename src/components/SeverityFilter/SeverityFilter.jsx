import { FILTERS, SEVERITY } from "../../constants";
import "./SeverityFilter.css";

export default function SeverityFilter({ active, onChange, counts, total }) {
  return (
    <div className="severity-filter">
      {FILTERS.map((f) => {
        const isActive = active === f;
        const meta = f === "all" ? null : SEVERITY[f];
        const count = f === "all" ? total : counts[f] || 0;
        const tone = meta ? meta.cssVar : "amber";

        return (
          <button
            key={f}
            type="button"
            className={`severity-filter__chip severity-filter__chip--${tone} ${
              isActive ? "is-active" : ""
            }`}
            onClick={() => onChange(f)}
          >
            {f} ({count})
          </button>
        );
      })}
    </div>
  );
}
