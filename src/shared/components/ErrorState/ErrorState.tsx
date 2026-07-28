import { IxButton, IxMessageBar } from "@siemens/ix-react";
import { useTranslation } from "react-i18next";
import "./ErrorState.css";

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "Something went wrong",
  message,
  onRetry,
}: ErrorStateProps) {
  const { t } = useTranslation();
  const resolvedTitle = title ?? t("common.genericError");

  return (
    <div className="error-state" role="alert">
      <IxMessageBar type="critical" className="error-state-message-bar">
        <div className="error-state-content">
          <strong>{resolvedTitle}</strong>
          <span>{message}</span>
        </div>
      </IxMessageBar>
      {onRetry && (
        <IxButton onClick={onRetry} variant="secondary">
          {t("common.retry")}
        </IxButton>
      )}
    </div>
  );
}
