import { IxButton, IxEmptyState } from "@siemens/ix-react";
import type { ReactNode } from "react";
import { iconInfo } from "@siemens/ix-icons/icons";

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: string;
  actionLabel?: string;
  onAction?: () => void;
  action?: ReactNode;
}

export function EmptyState({
  title,
  description,
  icon = iconInfo,
  actionLabel,
  onAction,
  action,
}: EmptyStateProps) {
  return (
    <IxEmptyState header={title} subHeader={description} icon={icon}>
      {action}

      {!action && actionLabel && onAction && (
        <IxButton onClick={onAction}>{actionLabel} </IxButton>
      )}
    </IxEmptyState>
  );
}
