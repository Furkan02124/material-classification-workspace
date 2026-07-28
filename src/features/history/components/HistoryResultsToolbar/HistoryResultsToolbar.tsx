import type { ClassificationHistory } from "../../../../shared/models";
import type { HistoryFilters } from "../../types/HistoryFilters";
import { HistoryExportButton } from "../HistoryExportButton/HistoryExportButton";
import { useTranslation } from "react-i18next";
import "./HistoryResultsToolbar.css";

interface HistoryResultsToolbarProps {
  entries: ClassificationHistory[];
  filters: HistoryFilters;
}

export function HistoryResultsToolbar({
  entries,
  filters,
}: HistoryResultsToolbarProps) {
  const { t } = useTranslation();

  return (
    <section
      className="history-results-toolbar"
      aria-label={t("history.title")}
    >
      <p className="history-results-toolbar__count" aria-live="polite">
        {t("history.resultCount", {
          count: entries.length,
        })}
      </p>
      <HistoryExportButton entries={entries} filters={filters} />
    </section>
  );
}
