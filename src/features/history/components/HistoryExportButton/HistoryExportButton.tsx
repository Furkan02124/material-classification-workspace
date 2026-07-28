import { useState } from "react";
import { IxButton } from "@siemens/ix-react";
import { iconDownload } from "@siemens/ix-icons/icons";
import type { ClassificationHistory } from "../../../../shared/models";
import type { HistoryFilters } from "../../types/HistoryFilters";
import { exportHistoryToExcel } from "../../export/exportHistoryToExcel";
import { useTranslation } from "react-i18next";
import "./HistoryExportButton.css";

interface HistoryExportButtonProps {
  entries: ClassificationHistory[];
  filters: HistoryFilters;
}

export function HistoryExportButton({
  entries,
  filters,
}: HistoryExportButtonProps) {
  const { t, i18n } = useTranslation();
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  async function handleExport(): Promise<void> {
    if (entries.length === 0 || isExporting) {
      return;
    }

    setIsExporting(true);
    setExportError(null);

    try {
      await exportHistoryToExcel({
        entries,
        filters,
        language: i18n.resolvedLanguage === "tr" ? "tr" : "en",
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : t("history.export.error");

      setExportError(message);
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <div className="history-export">
      <IxButton
        icon={iconDownload}
        disabled={entries.length === 0 || isExporting}
        onClick={() => void handleExport()}
      >
        {isExporting
          ? t("history.export.preparing")
          : t("history.export.button")}
      </IxButton>

      {exportError && (
        <span className="history-export-error" role="alert">
          {exportError}
        </span>
      )}
    </div>
  );
}
