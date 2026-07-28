import { IxButton, IxInput, IxSelect, IxSelectItem } from "@siemens/ix-react";
import { iconClear, iconSearch } from "@siemens/ix-icons/icons";
import type { ProjectFilters as ProjectFiltersType } from "../../types/ProjectFilters";
import { IxIcon } from "@siemens/ix-react";
import { useTranslation } from "react-i18next";
import "./ProjectFilters.css";

interface ProjectFiltersProps {
  filters: ProjectFiltersType;
  countries: string[];
  onChange: (filters: Partial<ProjectFiltersType>) => void;
  onClear: () => void;
}

export function ProjectFilters({
  filters,
  countries,
  onChange,
  onClear,
}: ProjectFiltersProps) {
  const { t } = useTranslation();
  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.status !== "all" ||
    filters.country !== "all";

  return (
    <section className="project-filters" aria-label="Project filters">
      <div className="project-filters-field project-filters-search">
        <IxInput
          label={t("projects.filters.searchLabel")}
          placeholder={t("projects.filters.searchPlaceholder")}
          value={filters.search}
          onInput={(event) => {
            onChange({
              search: event.currentTarget.value,
            });
          }}
        >
          <IxIcon slot="start" name={iconSearch} />
        </IxInput>
      </div>

      <div className="project-filters-field">
        <IxSelect
          label={t("projects.filters.statusLabel")}
          value={filters.status}
          onValueChange={(event) =>
            onChange({
              status: event.detail as ProjectFiltersType["status"],
            })
          }
        >
          <IxSelectItem value="all" label={t("projects.filters.allStatuses")} />
          <IxSelectItem
            value="not-started"
            label={t("projects.statuses.notStarted")}
          />
          <IxSelectItem value="active" label={t("projects.statuses.active")} />
          <IxSelectItem
            value="completed"
            label={t("projects.statuses.completed")}
          />
          <IxSelectItem
            value="archived"
            label={t("projects.statuses.archived")}
          />
        </IxSelect>
      </div>

      <div className="project-filters-field">
        <IxSelect
          label={t("projects.filters.countryLabel")}
          value={filters.country}
          onValueChange={(event) => {
            const value = event.detail;
            onChange({
              country: Array.isArray(value) ? (value[0] ?? "all") : value,
            });
          }}
        >
          <IxSelectItem
            value="all"
            label={t("projects.filters.allCountries")}
          />

          {countries.map((country) => (
            <IxSelectItem key={country} value={country} label={country} />
          ))}
        </IxSelect>
      </div>

      <div className="project-filters-actions">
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
