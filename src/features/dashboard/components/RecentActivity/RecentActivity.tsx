import { IxButton, IxIcon } from "@siemens/ix-react";
import { iconCheck, iconHistory } from "@siemens/ix-icons/icons";
import { useNavigate } from "react-router-dom";
import type { ClassificationHistory } from "../../../../shared/models";
import { useTranslation } from "react-i18next";
import "./RecentActivity.css";

interface RecentActivityProps {
  entries: ClassificationHistory[];
}

export function RecentActivity({ entries }: RecentActivityProps) {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  return (
    <section className="recent-activity dashboard-panel">
      <header className="recent-activity-header">
        <div>
          <h2 className="recent-activity-title">
            {t("dashboard.recent.title")}
          </h2>

          <p className="recent-activity-subtitle">
            {t("dashboard.recent.description")}
          </p>
        </div>

        <IxIcon name={iconHistory} />
      </header>

      {entries.length === 0 ? (
        <p className="recent-activity-empty">
          No classifications have been confirmed yet.
        </p>
      ) : (
        <ol className="recent-activity-list">
          {entries.slice(0, 4).map((entry) => (
            <li key={entry.id} className="recent-activity-item">
              <span className="recent-activity-marker">
                <IxIcon name={iconCheck} />
              </span>

              <div className="recent-activity-content">
                <strong>{entry.projectName}</strong>

                <span>
                  {t("dashboard.recent.confirmed", {
                    count: entry.materialCount,
                    name: entry.confirmedBy,
                  })}
                </span>

                <time dateTime={entry.confirmedAt}>
                  {new Intl.DateTimeFormat(i18n.resolvedLanguage ?? "en", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(new Date(entry.confirmedAt))}
                </time>
              </div>
            </li>
          ))}
        </ol>
      )}

      <IxButton variant="secondary" onClick={() => navigate("/history")}>
        {t("dashboard.recent.viewHistory")}
      </IxButton>
    </section>
  );
}
