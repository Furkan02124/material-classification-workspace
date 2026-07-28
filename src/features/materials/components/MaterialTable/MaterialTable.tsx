import { useMemo, useCallback } from "react";
import { useTranslation } from "react-i18next";

import { AgGridProvider, AgGridReact } from "ag-grid-react";

import {
  AllCommunityModule,
  type CellValueChangedEvent,
  type ColDef,
  type ValueFormatterParams,
} from "ag-grid-community";

import type {
  Material,
  MaterialCategory,
  MaterialStatus,
} from "../../../../shared/models";

import type {
  MaterialValidationError,
  MaterialValidationResult,
} from "../../validation/validateMaterial";

import { CategoryCellEditor } from "../CategoryCellEditor/CategoryCellEditor";
import { ixAgGridTheme } from "../../../../app/agGridTheme";
import { agGridLocales } from "../../../../i18n/agGridLocale";

import "./MaterialTable.css";

interface MaterialTableProps {
  materials: Material[];
  validationResults: MaterialValidationResult[];
  readOnly?: boolean;

  onMaterialChange: (materialId: string, changes: Partial<Material>) => void;
}

const modules = [AllCommunityModule];

export function MaterialTable({
  materials,
  validationResults,
  readOnly = false,
  onMaterialChange,
}: MaterialTableProps) {
  const { t, i18n } = useTranslation();

  const language = i18n.resolvedLanguage === "tr" ? "tr" : "en";

  const categoryLabels = useMemo<Record<MaterialCategory, string>>(
    () => ({
      mechanical: t("materials.categories.mechanical"),
      electrical: t("materials.categories.electrical"),
      automation: t("materials.categories.automation"),
      safety: t("materials.categories.safety"),
      other: t("materials.categories.other"),
    }),
    [t],
  );

  const statusLabels = useMemo<Record<MaterialStatus, string>>(
    () => ({
      unclassified: t("materials.statuses.unclassified"),
      classified: t("materials.statuses.classified"),
      "in-review": t("materials.statuses.inReview"),
      draft: t("materials.statuses.draft"),
      rejected: t("materials.statuses.rejected"),
    }),
    [t],
  );

  const validationByMaterialId = useMemo(
    () =>
      new Map(validationResults.map((result) => [result.materialId, result])),
    [validationResults],
  );

  const getValidationMessage = useCallback(
    (error: MaterialValidationError): string => {
      const translationKeys: Record<MaterialValidationError, string> = {
        "category-required": "materials.validation.categoryRequired",
        "quantity-positive": "materials.validation.quantityPositive",
        "comment-too-long": "materials.validation.commentTooLong",
        "rejection-comment-required":
          "materials.validation.rejectionCommentRequired",
      };

      return t(translationKeys[error]);
    },
    [t],
  );

  const columnDefinitions = useMemo<ColDef<Material>[]>(
    () => [
      {
        field: "materialNumber",
        headerName: t("materials.table.materialNumber"),
        minWidth: 190,
        pinned: "left",
      },
      {
        field: "description",
        headerName: t("materials.table.description"),
        minWidth: 260,
        flex: 2,
      },
      {
        field: "manufacturer",
        headerName: t("materials.table.manufacturer"),
        minWidth: 160,
        flex: 1,
      },
      {
        field: "quantity",
        headerName: t("materials.table.quantity"),
        minWidth: 110,
        maxWidth: 130,
      },
      {
        field: "unit",
        headerName: t("materials.table.unit"),
        minWidth: 90,
        maxWidth: 110,
      },
      {
        field: "category",
        headerName: t("materials.table.category"),
        minWidth: 170,

        editable: ({ data }) => !readOnly && data?.status !== "classified",

        cellEditor: CategoryCellEditor,

        cellEditorPopup: false,

        cellClass: "material-table-editable-cell material-table-category-cell",

        valueFormatter: (
          params: ValueFormatterParams<Material, MaterialCategory | null>,
        ) => {
          return params.value
            ? categoryLabels[params.value]
            : t("materials.categories.notAssigned");
        },
      },
      {
        field: "status",
        headerName: t("materials.table.status"),
        minWidth: 140,

        valueFormatter: (
          params: ValueFormatterParams<Material, MaterialStatus>,
        ) => {
          return params.value ? statusLabels[params.value] : "";
        },
      },
      {
        field: "comment",
        headerName: t("materials.table.comment"),
        minWidth: 240,
        flex: 1,

        editable: ({ data }) => !readOnly && data?.status !== "classified",

        cellClass: "material-table-editable-cell material-table-comment-cell",
      },
      {
        headerName: t("materials.table.validation"),
        colId: "validation",
        minWidth: 220,
        sortable: false,
        filter: false,

        valueGetter: ({ data }) => {
          if (!data) {
            return "";
          }

          if (data.status === "classified") {
            return t("materials.statuses.classified");
          }

          const validation = validationByMaterialId.get(data.id);

          if (!validation) {
            return "";
          }

          return validation.isValid
            ? t("materials.table.ready")
            : validation.errors.map(getValidationMessage).join(" ");
        },

        cellClassRules: {
          "material-table-validation--error": ({ data }) => {
            if (!data || data.status === "classified") {
              return false;
            }

            const validation = validationByMaterialId.get(data.id);

            return validation ? !validation.isValid : false;
          },

          "material-table-validation--valid": ({ data }) => {
            if (!data) {
              return false;
            }

            return validationByMaterialId.get(data.id)?.isValid === true;
          },

          "material-table-validation--classified": ({ data }) =>
            data?.status === "classified",
        },
      },
      {
        field: "updatedAt",
        headerName: t("materials.table.lastUpdated"),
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
    [
      categoryLabels,
      i18n.resolvedLanguage,
      readOnly,
      statusLabels,
      t,
      validationByMaterialId,
      getValidationMessage,
    ],
  );

  function handleCellValueChanged(
    event: CellValueChangedEvent<Material>,
  ): void {
    if (!event.data || event.newValue === event.oldValue) {
      return;
    }

    const field = event.colDef.field;

    if (field === "category") {
      onMaterialChange(event.data.id, {
        category: event.newValue as MaterialCategory,
      });

      return;
    }

    if (field === "comment") {
      onMaterialChange(event.data.id, {
        comment: String(event.newValue ?? ""),
      });
    }
  }

  return (
    <div className="material-table">
      <AgGridProvider modules={modules}>
        <AgGridReact<Material>
          theme={ixAgGridTheme}
          rowData={materials}
          columnDefs={columnDefinitions}
          localeText={agGridLocales[language]}
          getRowId={(params) => params.data.id}
          onCellValueChanged={handleCellValueChanged}
          stopEditingWhenCellsLoseFocus
          singleClickEdit={false}
          pagination
          paginationPageSize={25}
          paginationPageSizeSelector={[25, 50, 100]}
          defaultColDef={{
            sortable: true,
            resizable: true,
            filter: true,
          }}
          rowClassRules={{
            "material-table-row--invalid": ({ data }) => {
              if (!data || data.status === "classified") {
                return false;
              }

              const validation = validationByMaterialId.get(data.id);

              return validation ? !validation.isValid : false;
            },

            "material-table-row--classified": ({ data }) =>
              data?.status === "classified",
          }}
        />
      </AgGridProvider>
    </div>
  );
}
