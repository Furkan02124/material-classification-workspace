import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { AgGridProvider, AgGridReact } from "ag-grid-react";
import {
  AllCommunityModule,
  type ColDef,
  type RowClickedEvent,
  type ValueFormatterParams,
} from "ag-grid-community";
import type { Project, ProjectStatus } from "../../../../shared/models";
import { ixAgGridTheme } from "../../../../app/agGridTheme";
import { useTranslation } from "react-i18next";
import { agGridLocales } from "../../../../i18n/agGridLocale";
import "./ProjectTable.css";

interface ProjectTableProps {
  projects: Project[];
}

const modules = [AllCommunityModule];

export function ProjectTable({ projects }: ProjectTableProps) {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage === "tr" ? "tr" : "en";
  const statusLabels = useMemo<Record<ProjectStatus, string>>(() => ({
    "not-started": t("projects.statuses.notStarted"),
    active: t("projects.statuses.active"),
    completed: t("projects.statuses.completed"),
    archived: t("projects.statuses.archived"),
  }), [t]);

  const columnDefinitions = useMemo<ColDef<Project>[]>(
    () => [
      {
        field: "id",
        headerName: t("projects.table.projectId"),
        minWidth: 130,
        maxWidth: 170,
        pinned: "left",
      },
      {
        field: "name",
        headerName: t("projects.table.projectName"),
        minWidth: 220,
        flex: 2,
      },
      {
        field: "factory",
        headerName: t("projects.table.factory"),
        minWidth: 180,
        flex: 1,
      },
      {
        field: "country",
        headerName: t("projects.table.country"),
        minWidth: 140,
      },
      {
        field: "status",
        headerName: t("projects.table.status"),
        minWidth: 140,
        valueFormatter: (
          params: ValueFormatterParams<Project, ProjectStatus>,
        ) => {
          return params.value ? statusLabels[params.value] : "";
        },
      },
      {
        headerName: t("projects.table.progress"),
        minWidth: 170,
        sortable: false,
        valueGetter: ({ data }) => {
          if (!data || data.totalMaterials === 0) {
            return 0;
          }

          return Math.round(
            (data.classifiedMaterials / data.totalMaterials) * 100,
          );
        },
        valueFormatter: ({ value }) => `${value ?? 0}%`,
      },
      {
        field: "validationErrors",
        headerName: t("projects.table.errors"),
        minWidth: 110,
        maxWidth: 130,
      },
      {
        field: "updatedAt",
        headerName: t("projects.table.lastUpdated"),
        minWidth: 180,
        valueFormatter: ({ value }) => {
          if (!value) {
            return "";
          }

          return new Intl.DateTimeFormat(i18n.resolvedLanguage ?? "en", {
            dateStyle: "medium",
            timeStyle: "short",
          }).format(new Date(value));
        },
      },
    ],
    [i18n.resolvedLanguage, t, statusLabels],
  );

  function handleRowClick(event: RowClickedEvent<Project>): void {
    if (!event.data) {
      return;
    }

    navigate(`/projects/${event.data.id}/classify`);
  }

  return (
    <div className="project-table">
      <AgGridProvider modules={modules}>
        <AgGridReact<Project>
          theme={ixAgGridTheme}
          rowData={projects}
          columnDefs={columnDefinitions}
          getRowId={(params) => params.data.id}
          onRowClicked={handleRowClick}
          animateRows
          pagination
          paginationPageSize={10}
          paginationPageSizeSelector={[10, 25, 50]}
          domLayout="normal"
          localeText={agGridLocales[language]}
          defaultColDef={{
            sortable: true,
            resizable: true,
            filter: false,
          }}
        />
      </AgGridProvider>
    </div>
  );
}
