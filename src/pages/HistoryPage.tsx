import { iconHistory } from "@siemens/ix-icons/icons";
import { HistoryFilters } from "../features/history/components/HistoryFilters/HistoryFilters";
import { HistoryTable } from "../features/history/components/HistoryTable/HistoryTable";
import { useHistoryFilters } from "../features/history/hooks/useHistoryFilters";
import { useHistoryQuery } from "../features/history/hooks/useHistoryQuery";
import { EmptyState } from "../shared/components/EmptyState/EmptyState";
import { ErrorState } from "../shared/components/ErrorState/ErrorState";
import { LoadingState } from "../shared/components/LoadingState/LoadingState";
import { PageContainer } from "../shared/components/PageContainer/PageContainer";
import { PageHeader } from "../shared/components/PageHeader/PageHeader";
import { HistoryResultsToolbar } from "../features/history/components/HistoryResultsToolbar/HistoryResultsToolbar";
import { useTranslation } from "react-i18next";

export function HistoryPage() {
  const { t } = useTranslation();
  const { filters, updateFilters, clearFilters } = useHistoryFilters();
  const historyQuery = useHistoryQuery(filters);
  const hasActiveFilters =
    filters.projectId.trim() !== "" || filters.confirmedBy.trim() !== "";

  return (
    <PageContainer>
      <PageHeader
        title={t("history.title")}
        description={t("history.description")}
      />

      <HistoryFilters
        filters={filters}
        onChange={updateFilters}
        onClear={clearFilters}
      />
      {historyQuery.isPending && (
        <LoadingState message={t("history.states.loading")} />
      )}

      {historyQuery.isError && (
        <ErrorState
          title={t("history.states.errorTitle")}
          message={historyQuery.error.message}
          onRetry={() => void historyQuery.refetch()}
        />
      )}

      {historyQuery.isSuccess && historyQuery.data.data.length === 0 && (
        <EmptyState
          title={
            hasActiveFilters
              ? t("history.states.noMatchesTitle")
              : t("history.states.noHistoryTitle")
          }
          description={
            hasActiveFilters
              ? t("history.states.noMatchesDescription")
              : t("history.states.noHistoryDescription")
          }
          icon={iconHistory}
          actionLabel={hasActiveFilters ? t("common.clearFilters") : undefined}
          onAction={hasActiveFilters ? clearFilters : undefined}
        />
      )}

      {historyQuery.isSuccess && historyQuery.data.data.length > 0 && (
        <>
          <HistoryResultsToolbar
            entries={historyQuery.data.data}
            filters={filters}
          />

          <HistoryTable entries={historyQuery.data.data} />
        </>
      )}
    </PageContainer>
  );
}
