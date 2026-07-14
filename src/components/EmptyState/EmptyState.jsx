import { ClipboardList, Info } from "lucide-react";
import "./EmptyState.css";

export function AwaitingReviewState() {
  return (
    <div className="empty-state">
      <ClipboardList size={26} className="empty-state__icon" />
      <div className="empty-state__title">
        Notes will show up here, pinned to the lines they refer to.
      </div>
      <div className="empty-state__subtitle">
        Paste code on the left and run a review to start.
      </div>
    </div>
  );
}

export function CleanPassState() {
  return (
    <div className="empty-state empty-state--clean">
      <Info size={22} />
      <div className="empty-state__title">Nothing to flag. Clean pass.</div>
    </div>
  );
}
