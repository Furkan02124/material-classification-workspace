import { IxButton } from "@siemens/ix-react";
import { iconArrowLeft, iconArrowRight } from "@siemens/ix-icons/icons";
import { useTranslation } from "react-i18next";
import "./WorkspaceActions.css";

interface WorkspaceActionsProps {
  canReview: boolean;
  isSaving: boolean;
  validationErrorCount: number;
  onBack: () => void;
  onReview: () => void;
}

export function WorkspaceActions({
  canReview,
  isSaving,
  validationErrorCount,
  onBack,
  onReview,
}: WorkspaceActionsProps) {
  const { t } = useTranslation();

  let disabledReason: string | undefined;

  if (isSaving) {
    disabledReason = t("workspace.actions.waitForSave");
  } else if (validationErrorCount > 0) {
    disabledReason = t("workspace.actions.resolveErrors");
  }

  return (
    <footer className="workspace-actions">
      <IxButton variant="secondary" icon={iconArrowLeft} onClick={onBack}>
        {t("workspace.actions.back")}
      </IxButton>

      <div className="workspace-actions-review">
        {disabledReason && (
          <span className="workspace-actions-hint">{disabledReason}</span>
        )}

        <IxButton
          icon={iconArrowRight}
          disabled={!canReview}
          onClick={onReview}
        >
          {t("workspace.actions.review")}
        </IxButton>
      </div>
    </footer>
  );
}
