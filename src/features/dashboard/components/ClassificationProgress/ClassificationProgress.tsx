import { IxPill, IxProgressIndicator } from "@siemens/ix-react";
import type { DashboardSummary } from "../../types/DashboardData";
import { useTranslation } from "react-i18next";
import "./ClassificationProgress.css";

interface ClassificationProgressProps {
  summary: DashboardSummary;
}

export function ClassificationProgress({
  summary,
}: ClassificationProgressProps) {
  const { t } = useTranslation();
  const remainingMaterials =
    summary.totalMaterials - summary.classifiedMaterials;

  return (
    <section className="classification-progress dashboard-panel">
      <header className="classification-progress-header">
        <div>
          <h2 className="classification-progress-title">
            {t("dashboard.progress.title")}
          </h2>

          <p className="classification-progress-description">
            {t("dashboard.progress.description")}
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
          <span>{t("dashboard.progress.classified")}</span>
        </div>

        <div>
          <strong>{remainingMaterials}</strong>
          <span>{t("dashboard.progress.remaining")}</span>
        </div>

        <div>
          <strong>{summary.totalMaterials}</strong>
          <span>{t("dashboard.progress.totalMaterials")}</span>
        </div>
      </div>

      <footer className="classification-progress-footer">
        <IxPill variant="info">
          {t("dashboard.progress.savedDraft", {
            count: summary.projectsWithDrafts,
          })}
        </IxPill>

        {summary.validationErrors > 0 && (
          <IxPill variant="warning">
            {t("dashboard.progress.validationError", {
              count: summary.validationErrors,
            })}
          </IxPill>
        )}
      </footer>
    </section>
  );
}
