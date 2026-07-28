import { IxPill, IxProgressIndicator } from "@siemens/ix-react";
import type { DashboardSummary } from "../../types/DashboardData";
import "./ClassificationProgress.css";

interface ClassificationProgressProps {
  summary: DashboardSummary;
}

export function ClassificationProgress({
  summary,
}: ClassificationProgressProps) {
  const remainingMaterials =
    summary.totalMaterials - summary.classifiedMaterials;

  return (
    <section className="classification-progress dashboard-panel">
      <header className="classification-progress-header">
        <div>
          <h2 className="classification-progress-title">
            Overall classification progress
          </h2>

          <p className="classification-progress-description">
            Progress across all available factory projects
          </p>
        </div>

        <strong className="classification-progress-percentage">
          {summary.completionPercentage}%
        </strong>
      </header>

      <div className="classification-progress-bar">
        <IxProgressIndicator value={summary.completionPercentage} />
      </div>

      <div className="classification-progress-numbers">
        <div>
          <strong>{summary.classifiedMaterials}</strong>
          <span>Classified</span>
        </div>

        <div>
          <strong>{remainingMaterials}</strong>
          <span>Remaining</span>
        </div>

        <div>
          <strong>{summary.totalMaterials}</strong>
          <span>Total materials</span>
        </div>
      </div>

      <footer className="classification-progress-footer">
        <IxPill variant="info">
          {summary.projectsWithDrafts}{" "}
          {summary.projectsWithDrafts === 1 ? "saved draft" : "saved drafts"}
        </IxPill>

        {summary.validationErrors > 0 && (
          <IxPill variant="warning">
            {summary.validationErrors}{" "}
            {summary.validationErrors === 1
              ? "validation error"
              : "validation errors"}
          </IxPill>
        )}
      </footer>
    </section>
  );
}
