import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

interface MockIxButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: string;
  variant?: string;
}

export function IxButton(props: MockIxButtonProps) {
  const { children, type = "button", ...buttonProps } = props;

  delete buttonProps.icon;
  delete buttonProps.variant;

  return (
    <button type={type} {...buttonProps}>
      {children}
    </button>
  );
}

interface MockIxEmptyStateProps extends HTMLAttributes<HTMLElement> {
  header?: string;
  subHeader?: string;
  icon?: string;
  children?: ReactNode;
}

export function IxEmptyState(props: MockIxEmptyStateProps) {
  const { header, subHeader, children, ...containerProps } = props;

  delete containerProps.icon;

  return (
    <section {...containerProps}>
      {header && <h2>{header}</h2>}
      {subHeader && <p>{subHeader}</p>}
      {children}
    </section>
  );
}

interface MockIxMessageBarProps extends HTMLAttributes<HTMLDivElement> {
  type?: string;
  persistent?: boolean;
  children?: ReactNode;
}

export function IxMessageBar(props: MockIxMessageBarProps) {
  const { children, ...containerProps } = props;

  delete containerProps.type;
  delete containerProps.persistent;

  return <div {...containerProps}>{children}</div>;
}
