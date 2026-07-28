import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import type { ClassificationHistory } from "../../../shared/models";
import type { HistoryFilters } from "../types/HistoryFilters";
import i18n from "../../../i18n/i18n";

interface ExportHistoryOptions {
  entries: ClassificationHistory[];
  filters: HistoryFilters;
  language: "en" | "tr";
}

export async function exportHistoryToExcel({
  entries,
  filters,
  language,
}: ExportHistoryOptions): Promise<void> {
  const t = i18n.getFixedT(language);

  const workbook = new ExcelJS.Workbook();

  workbook.creator = "Material Classification Workspace";

  workbook.created = new Date();
  workbook.modified = new Date();

  const historyWorksheet = workbook.addWorksheet(
    t("history.export.historyWorksheet"),
  );

  historyWorksheet.columns = [
    {
      header: t("history.export.columns.confirmedAt"),
      key: "confirmedAt",
      width: 24,
    },
    {
      header: t("history.export.columns.projectId"),
      key: "projectId",
      width: 18,
    },
    {
      header: t("history.export.columns.projectName"),
      key: "projectName",
      width: 36,
    },
    {
      header: t("history.export.columns.confirmedBy"),
      key: "confirmedBy",
      width: 24,
    },
    {
      header: t("history.export.columns.materialCount"),
      key: "materialCount",
      width: 18,
    },
    {
      header: t("history.export.columns.exportFileName"),
      key: "exportFileName",
      width: 36,
    },
  ];

  entries.forEach((entry) => {
    historyWorksheet.addRow({
      confirmedAt: new Date(entry.confirmedAt),
      projectId: entry.projectId,
      projectName: entry.projectName,
      confirmedBy: entry.confirmedBy,
      materialCount: entry.materialCount,
      exportFileName: entry.exportFileName,
    });
  });

  const headerRow = historyWorksheet.getRow(1);

  headerRow.font = {
    bold: true,
  };

  headerRow.height = 24;

  historyWorksheet.views = [
    {
      state: "frozen",
      ySplit: 1,
    },
  ];

  historyWorksheet.autoFilter = {
    from: "A1",
    to: "F1",
  };

  historyWorksheet.getColumn("confirmedAt").numFmt = "yyyy-mm-dd hh:mm";

  const metadataWorksheet = workbook.addWorksheet(
    t("history.export.informationWorksheet"),
  );

  metadataWorksheet.columns = [
    {
      header: t("history.export.metadata.property"),
      key: "property",
      width: 28,
    },
    {
      header: t("history.export.metadata.value"),
      key: "value",
      width: 50,
    },
  ];

  metadataWorksheet.addRows([
    {
      property: t("history.export.metadata.generatedAt"),
      value: new Date().toLocaleString(language),
    },
    {
      property: t("history.export.metadata.recordCount"),
      value: entries.length,
    },
    {
      property: t("history.export.metadata.projectFilter"),
      value: filters.projectId || t("history.export.metadata.all"),
    },
    {
      property: t("history.export.metadata.userFilter"),
      value: filters.confirmedBy || t("history.export.metadata.all"),
    },
  ]);

  metadataWorksheet.getRow(1).font = {
    bold: true,
  };

  const buffer = await workbook.xlsx.writeBuffer();

  const blob = new Blob([buffer as BlobPart], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const date = new Date().toISOString().slice(0, 10);

  const baseFileName = t("history.export.fileName");

  saveAs(blob, `${baseFileName}-${date}.xlsx`);
}
