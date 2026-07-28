import { IxButton, IxMessageBar } from "@siemens/ix-react";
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
  return (
    <div className="error-state" role="alert">
      <IxMessageBar type="critical" className="error-state-message-bar">
        <div className="error-state-content">
          <strong>{title}</strong>
          <span>{message}</span>
        </div>
      </IxMessageBar>
      {onRetry && (
        <IxButton onClick={onRetry} variant="secondary">
          Retry
        </IxButton>
      )}
    </div>
  );
}
