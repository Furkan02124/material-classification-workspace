import type { ReactNode } from "react";
import { Suspense } from "react";
import { LoadingState } from "../LoadingState/LoadingState";

interface RouteSuspenseProps {
  children: ReactNode;
}

export function RouteSuspense({ children }: RouteSuspenseProps) {
  return (
    <Suspense fallback={<LoadingState message="Loading..." />}>
      {children}
    </Suspense>
  );
}
