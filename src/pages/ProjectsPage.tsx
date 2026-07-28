import { PageHeader } from "../shared/components/PageHeader/PageHeader";
import { PageContainer } from "../shared/components/PageContainer/PageContainer";
import { useProjectsQuery } from "../features/projects/hooks/useProjectsQuery";
import { useProjectFilters } from "../features/projects/hooks/useProjectFilters";
import { ProjectFilters } from "../features/projects/components/ProjectFilters/ProjectFilters";
import { ErrorState } from "../shared/components/ErrorState/ErrorState";
import { EmptyState } from "../shared/components/EmptyState/EmptyState";
import { LoadingState } from "../shared/components/LoadingState/LoadingState";
import { iconSearch } from "@siemens/ix-icons/icons";
import { useDebouncedValue } from "../shared/hooks/useDebouncedValue";
import { useMemo } from "react";
import { ProjectTable } from "../features/projects/components/ProjectTable/ProjectTable";
import { useTranslation } from "react-i18next";

export function ProjectsPage() {
  const { filters, updateFilters, clearFilters } = useProjectFilters();
  const debouncedSearch = useDebouncedValue(filters.search, 400);
  const { t } = useTranslation();

  const queryFilters = useMemo(
    () => ({
      status: filters.status,
      country: filters.country,
      search: debouncedSearch,
    }),
    [debouncedSearch, filters.status, filters.country],
  );

  const projectsQuery = useProjectsQuery(queryFilters);
  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.status !== "all" ||
    filters.country !== "all";

  const countries = projectsQuery.data?.data
    ? Array.from(
        new Set(projectsQuery.data.data.map((project) => project.country)),
      ).sort()
    : [];

  return (
    <PageContainer>
      <PageHeader
        title={t("projects.title")}
        description={t("projects.description")}
      />
      <ProjectFilters
        filters={filters}
        countries={countries}
        onChange={updateFilters}
        onClear={clearFilters}
      />

      {projectsQuery.isSuccess && (
        <p aria-live="polite">
          {t("projects.resultCount", {
            count: projectsQuery.data.total,
          })}
        </p>
      )}

      <p>Projects search goes here.</p>
      {projectsQuery.isPending && (
        <LoadingState message={t("projects.states.loading")} />
      )}

      {projectsQuery.isError && (
        <ErrorState
          title={t("projects.states.errorTitle")}
          message={projectsQuery.error.message}
          onRetry={() => void projectsQuery.refetch()}
        />
      )}

      {projectsQuery.isSuccess && projectsQuery.data.data.length === 0 && (
        <EmptyState
          title={
            hasActiveFilters
              ? t("projects.states.noMatchesTitle")
              : t("projects.states.noProjectsTitle")
          }
          description={
            hasActiveFilters
              ? t("projects.states.noMatchesDescription")
              : t("projects.states.noProjectsDescription")
          }
          actionLabel={hasActiveFilters ? t("common.clearFilters") : undefined}
          onAction={hasActiveFilters ? clearFilters : undefined}
          icon={iconSearch}
        />
      )}

      {projectsQuery.isSuccess && projectsQuery.data.data.length > 0 && (
        <ProjectTable projects={projectsQuery.data.data} />
      )}
    </PageContainer>
  );
}
