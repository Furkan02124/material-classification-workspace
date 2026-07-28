import { useMemo } from "react";
import { AgGridProvider, AgGridReact } from "ag-grid-react";
import { AllCommunityModule, type ColDef } from "ag-grid-community";
import type { ClassificationHistory } from "../../../../shared/models";
import { ixAgGridTheme } from "../../../../app/agGridTheme";
import { useTranslation } from "react-i18next";
import { agGridLocales } from "../../../../i18n/agGridLocale";
import "./HistoryTable.css";

interface HistoryTableProps {
  entries: ClassificationHistory[];
}

const modules = [AllCommunityModule];

export function HistoryTable({ entries }: HistoryTableProps) {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage === "tr" ? "tr" : "en";

  const columnDefinitions = useMemo<ColDef<ClassificationHistory>[]>(
    () => [
      {
        field: "confirmedAt",
        headerName: t("history.table.confirmedAt"),
        minWidth: 190,
        sort: "desc",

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
      {
        field: "projectId",
        headerName: t("history.table.projectId"),
        minWidth: 140,
        pinned: "left",
      },
      {
        field: "projectName",
        headerName: t("history.table.projectName"),
        minWidth: 240,
        flex: 2,
      },
      {
        field: "confirmedBy",
        headerName: t("history.table.confirmedBy"),
        minWidth: 180,
        flex: 1,
      },
      {
        field: "materialCount",
        headerName: t("history.table.materials"),
        minWidth: 120,
        maxWidth: 150,
      },
      {
        field: "exportFileName",
        headerName: t("history.table.exportFile"),
        minWidth: 240,
        flex: 1,
      },
    ],
    [i18n.resolvedLanguage, t],
  );

  return (
    <div className="history-table">
      <AgGridProvider modules={modules}>
        <AgGridReact<ClassificationHistory>
          theme={ixAgGridTheme}
          rowData={entries}
          columnDefs={columnDefinitions}
          getRowId={(params) => params.data.id}
          pagination
          paginationPageSize={10}
          paginationPageSizeSelector={[10, 25, 50]}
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
