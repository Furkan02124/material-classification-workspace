import { IxButton, IxInput } from "@siemens/ix-react";
import { iconClear } from "@siemens/ix-icons/icons";
import type { HistoryFilters as HistoryFiltersType } from "../../types/HistoryFilters";
import { useTranslation } from "react-i18next";
import "./HistoryFilters.css";

interface HistoryFiltersProps {
  filters: HistoryFiltersType;

  onChange: (changes: Partial<HistoryFiltersType>) => void;

  onClear: () => void;
}

export function HistoryFilters({
  filters,
  onChange,
  onClear,
}: HistoryFiltersProps) {
  const { t } = useTranslation();
  const hasActiveFilters =
    filters.projectId.trim() !== "" || filters.confirmedBy.trim() !== "";

  return (
    <section className="history-filters" aria-label={t("history.title")}>
      <div className="history-filters-field">
        <IxInput
          label={t("history.filters.projectId")}
          placeholder={t("history.filters.projectIdPlaceholder")}
          value={filters.projectId}
          onInput={(event) => {
            onChange({
              projectId: event.currentTarget.value,
            });
          }}
        />
      </div>

      <div className="history-filters-field">
        <IxInput
          label={t("history.filters.confirmedBy")}
          placeholder={t("history.filters.confirmedByPlaceholder")}
          value={filters.confirmedBy}
          onInput={(event) => {
            onChange({
              confirmedBy: event.currentTarget.value,
            });
          }}
        />
      </div>

      <div className="history-filters-actions">
        <IxButton
          variant="secondary"
          icon={iconClear}
          disabled={!hasActiveFilters}
          onClick={onClear}
        >
          {t("common.clearFilters")}
        </IxButton>
      </div>
    </section>
  );
}
