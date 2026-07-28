import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import type { HistoryFilters } from "../types/HistoryFilters";

export function useHistoryFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const projectId = searchParams.get("projectId") ?? "";
  const confirmedBy = searchParams.get("confirmedBy") ?? "";
  const filters = useMemo<HistoryFilters>(
    () => ({
      projectId,
      confirmedBy,
    }),
    [confirmedBy, projectId],
  );

  const updateFilters = useCallback(
    (changes: Partial<HistoryFilters>): void => {
      const updatedFilters: HistoryFilters = {
        projectId: changes.projectId ?? projectId,

        confirmedBy: changes.confirmedBy ?? confirmedBy,
      };

      const nextSearchParams = new URLSearchParams();

      if (updatedFilters.projectId.trim()) {
        nextSearchParams.set("projectId", updatedFilters.projectId.trim());
      }

      if (updatedFilters.confirmedBy.trim()) {
        nextSearchParams.set("confirmedBy", updatedFilters.confirmedBy.trim());
      }

      setSearchParams(nextSearchParams);
    },
    [confirmedBy, projectId, setSearchParams],
  );

  const clearFilters = useCallback((): void => {
    setSearchParams({});
  }, [setSearchParams]);

  return {
    filters,
    updateFilters,
    clearFilters,
  };
}
