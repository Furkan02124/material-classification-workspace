import { useSearchParams } from "react-router-dom";
import type { ProjectStatus } from "../../../shared/models";
import { useCallback, useMemo } from "react";
import {
  defaultProjectFilters,
  type ProjectFilters,
} from "../types/ProjectFilters";

const validProjectStatuses: ProjectStatus[] = [
  "not-started",
  "active",
  "completed",
  "archived",
];

function isProjectStatus(value: string): value is ProjectStatus {
  return validProjectStatuses.includes(value as ProjectStatus);
}

export function useProjectFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("q") ?? defaultProjectFilters.search;
  const statusParameter =
    searchParams.get("status") ?? defaultProjectFilters.status;
  const status = isProjectStatus(statusParameter)
    ? statusParameter
    : defaultProjectFilters.status;
  const country = searchParams.get("country") ?? defaultProjectFilters.country;

  const filters = useMemo<ProjectFilters>(
    () => ({
      search,
      status,
      country,
    }),
    [search, status, country],
  );

  const updateFilters = useCallback(
    (nextFilters: Partial<ProjectFilters>): void => {
      const updatedSearch = nextFilters.search ?? search;

      const updatedStatus = nextFilters.status ?? status;

      const updatedCountry = nextFilters.country ?? country;

      const nextSearchParams = new URLSearchParams();

      if (updatedSearch.trim()) {
        nextSearchParams.set("q", updatedSearch.trim());
      }

      if (updatedStatus !== "all") {
        nextSearchParams.set("status", updatedStatus);
      }

      if (updatedCountry !== "all") {
        nextSearchParams.set("country", updatedCountry);
      }

      setSearchParams(nextSearchParams);
    },
    [country, search, setSearchParams, status],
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
