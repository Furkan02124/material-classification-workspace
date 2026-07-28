import {
  IxButton,
  IxIcon,
  IxPill,
  IxProgressIndicator,
} from "@siemens/ix-react";
import { iconArrowRight, iconWarning, iconPlay } from "@siemens/ix-icons/icons";
import { useNavigate } from "react-router-dom";
import type { Project } from "../../../../shared/models";
import "./AttentionProjects.css";
import { useTranslation } from "react-i18next";

interface AttentionProjectsProps {
  projects: Project[];
}

function getProgress(project: Project): number {
  if (project.totalMaterials === 0) {
    return 0;
  }

  return Math.round(
    (project.classifiedMaterials / project.totalMaterials) * 100,
  );
}

export function AttentionProjects({ projects }: AttentionProjectsProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <section
      className="attention-projects"
      aria-labelledby="attention-projects-title"
    >
      <header className="attention-projects-header">
        <div>
          <h2
            id="attention-projects-title"
            className="attention-projects-title"
          >
            {t("dashboard.attention.title")}
          </h2>

          <p className="attention-projects-description">
            {t("dashboard.attention.description")}
          </p>
        </div>

        <IxButton variant="secondary" onClick={() => navigate("/projects")}>
          {t("common.viewAllProjects")}
        </IxButton>
      </header>

      {projects.length === 0 ? (
        <p className="attention-projects-empty">
          {t("dashboard.attention.noProjects")}
        </p>
      ) : (
        <div className="attention-projects-list">
          {projects.map((project) => {
            const progress = getProgress(project);

            return (
              <article key={project.id} className="attention-projects-item">
                <div className="attention-projects-identity">
                  <div className="attention-projects-icon">
                    <IxIcon
                      name={
                        project.validationErrors > 0 ? iconWarning : iconPlay
                      }
                    />
                  </div>

                  <div className="attention-projects-text">
                    <h3 className="attention-projects-name">{project.name}</h3>

                    <p className="attention-projects-meta">
                      {project.id} · {project.factory} · {project.country}
                    </p>
                  </div>
                </div>

                <div className="attention-projects-progress">
                  <div className="attention-projects-progress-header">
                    {t("dashboard.attention.classificationProgress")}
                    <strong>{progress}%</strong>
                  </div>

                  <IxProgressIndicator value={progress} />

                  <span className="attention-projects-progress-detail">
                    {t("dashboard.kpis.materialProgress", {
                      classified: project.classifiedMaterials,
                      total: project.totalMaterials,
                    })}
                  </span>
                </div>

                <div className="attention-projects-status">
                  {project.validationErrors > 0 && (
                    <IxPill variant="warning">
                      {t("dashboard.progress.validationError", {
                        count: project.validationErrors,
                      })}
                    </IxPill>
                  )}

                  {project.hasDraft && (
                    <IxPill variant="info">
                      {t("dashboard.attention.draftAvailable")}
                    </IxPill>
                  )}
                </div>

                <IxButton
                  variant="tertiary"
                  icon={iconArrowRight}
                  aria-label={`${t("dashboard.attention.continue")} ${project.name}`}
                  onClick={() => navigate(`/projects/${project.id}/classify`)}
                >
                  {t("dashboard.attention.continue")}
                </IxButton>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
