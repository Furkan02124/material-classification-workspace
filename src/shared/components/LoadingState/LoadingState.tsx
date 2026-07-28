import { IxSpinner } from "@siemens/ix-react";
import "./LoadingState.css";

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = "Loading..." }: LoadingStateProps) {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <IxSpinner size="large" />
      <p className="loading-state-message">{message}</p>
    </div>
  );
}
