import { IxSpinner } from "@siemens/ix-react";
import { useTranslation } from "react-i18next";
import "./LoadingState.css";

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = "Loading..." }: LoadingStateProps) {
  const { t } = useTranslation();
  const resolvedMessage = message ?? t("common.loading");
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <IxSpinner size="large" />
      <p className="loading-state-message">{resolvedMessage}</p>
    </div>
  );
}
