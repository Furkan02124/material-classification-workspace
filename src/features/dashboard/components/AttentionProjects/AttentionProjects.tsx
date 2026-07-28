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
            Projects requiring attention
          </h2>

          <p className="attention-projects-description">
            Continue drafts and resolve outstanding validation issues.
          </p>
        </div>

        <IxButton variant="secondary" onClick={() => navigate("/projects")}>
          View all projects
        </IxButton>
      </header>

      {projects.length === 0 ? (
        <p className="attention-projects-empty">
          No projects currently require attention.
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
                    <span>Classification progress</span>
                    <strong>{progress}%</strong>
                  </div>

                  <IxProgressIndicator value={progress} />

                  <span className="attention-projects-progress-detail">
                    {project.classifiedMaterials} of {project.totalMaterials}{" "}
                    materials
                  </span>
                </div>

                <div className="attention-projects-status">
                  {project.validationErrors > 0 && (
                    <IxPill variant="warning">
                      {project.validationErrors}{" "}
                      {project.validationErrors === 1
                        ? "validation error"
                        : "validation errors"}
                    </IxPill>
                  )}

                  {project.hasDraft && (
                    <IxPill variant="info">Draft available</IxPill>
                  )}
                </div>

                <IxButton
                  variant="tertiary"
                  icon={iconArrowRight}
                  aria-label={`Continue classification for ${project.name}`}
                  onClick={() => navigate(`/projects/${project.id}/classify`)}
                >
                  Continue
                </IxButton>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
