import { IxPill } from "@siemens/ix-react";
import "./WorkspaceStatus.css";
import { useTranslation } from "react-i18next";

interface WorkspaceStatusProps {
  totalMaterials: number;
  changedMaterials: number;
  validationErrors: number;
  isSaving: boolean;
  saveError: string | null;
  lastSavedAt: string | null;
}

export function WorkspaceStatus({
  totalMaterials,
  changedMaterials,
  validationErrors,
  isSaving,
  saveError,
  lastSavedAt,
}: WorkspaceStatusProps) {
  const { t, i18n } = useTranslation();

  let saveLabel = t("workspace.status.allSaved");
  let saveVariant = "success";

  if (saveError) {
    saveLabel = t("workspace.status.saveFailed");
    saveVariant = "critical";
  } else if (isSaving) {
    saveLabel = t("workspace.status.saving");
    saveVariant = "info";
  } else if (changedMaterials > 0) {
    saveLabel = t("workspace.status.unsavedChange", {
      count: changedMaterials,
    });

    saveVariant = "warning";
  }

  return (
    <section
      className="workspace-status"
      aria-label={t("workspace.statusLabel")}
    >
      <div className="workspace-status__summary">
        <span>
          {t("workspace.status.material", {
            count: totalMaterials,
          })}
        </span>

        {validationErrors > 0 && (
          <IxPill variant="warning">
            {t("workspace.status.validationError", {
              count: validationErrors,
            })}
          </IxPill>
        )}
      </div>

      <div className="workspace-status__save" role="status" aria-live="polite">
        <IxPill
          variant={saveVariant as "success" | "critical" | "info" | "warning"}
        >
          {saveLabel}
        </IxPill>

        {!isSaving && !saveError && changedMaterials === 0 && lastSavedAt && (
          <span>
            {t("workspace.status.lastSaved", {
              time: new Intl.DateTimeFormat(i18n.resolvedLanguage ?? "en", {
                timeStyle: "short",
              }).format(new Date(lastSavedAt)),
            })}
          </span>
        )}
      </div>
    </section>
  );
}
