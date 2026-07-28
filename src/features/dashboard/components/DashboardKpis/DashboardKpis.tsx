import { IxIcon } from "@siemens/ix-react";
import {
  iconFolder,
  iconPlay,
  iconPiechart,
  iconWarning,
} from "@siemens/ix-icons/icons";
import type { DashboardSummary } from "../../types/DashboardData";
import { useTranslation } from "react-i18next";
import "./DashboardKpis.css";

interface DashboardKpisProps {
  summary: DashboardSummary;
}

interface KpiItem {
  label: string;
  value: string;
  description: string;
  icon: string;
  tone: "neutral" | "primary" | "success" | "warning";
}

export function DashboardKpis({ summary }: DashboardKpisProps) {
  const { t } = useTranslation();
  const items: KpiItem[] = [
    {
      label: t("dashboard.kpis.totalProjects"),
      value: String(summary.totalProjects),
      description: t("dashboard.kpis.currentlyActive", {
        count: summary.activeProjects,
      }),
      icon: iconFolder,
      tone: "neutral",
    },
    {
      label: t("dashboard.kpis.activeProjects"),
      value: String(summary.activeProjects),
      description: t("dashboard.kpis.openWork"),
      icon: iconPlay,
      tone: "primary",
    },
    {
      label: t("dashboard.kpis.classificationProgress"),
      value: `${summary.completionPercentage}%`,
      description: t("dashboard.kpis.materialProgress", {
        classified: summary.classifiedMaterials,
        total: summary.totalMaterials,
      }),
      icon: iconPiechart,
      tone: "success",
    },
    {
      label: t("dashboard.kpis.validationErrors"),
      value: String(summary.validationErrors),
      description: t("dashboard.kpis.requireResolution"),
      icon: iconWarning,
      tone: "warning",
    },
  ];

  return (
    <section
      className="dashboard-kpis"
      aria-label={t("dashboard.overviewLabel")}
    >
      {items.map((item) => (
        <article
          key={item.label}
          className={`dashboard-kpis-card dashboard-kpis-card--${item.tone}`}
        >
          <div className="dashboard-kpis-top">
            <span className="dashboard-kpis-label">{item.label}</span>

            <span className="dashboard-kpis-icon">
              <IxIcon name={item.icon} />
            </span>
          </div>

          <strong className="dashboard-kpis-value">{item.value}</strong>

          <span className="dashboard-kpis-description">{item.description}</span>
        </article>
      ))}
    </section>
  );
}
