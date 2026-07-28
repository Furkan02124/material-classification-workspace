import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ClassificationHistory } from "../../../../shared/models";
import { HistoryExportButton } from "./HistoryExportButton";
import { exportHistoryToExcel } from "../../export/exportHistoryToExcel";

vi.mock("../../export/exportHistoryToExcel", () => ({
  exportHistoryToExcel: vi.fn(),
}));

const entry: ClassificationHistory = {
  id: "HIST-001",
  projectId: "PRJ-001",
  projectName: "Berlin Factory Expansion",
  confirmedBy: "Demo User",
  confirmedAt: "2026-07-28T10:00:00.000Z",
  materialCount: 10,
  exportFileName: "PRJ-001-classification.xlsx",
};

describe("HistoryExportButton", () => {
  beforeEach(() => {
    vi.mocked(exportHistoryToExcel).mockReset();
  });

  it("is disabled when there are no entries", () => {
    render(
      <HistoryExportButton
        entries={[]}
        filters={{
          projectId: "",
          confirmedBy: "",
        }}
      />,
    );

    expect(
      screen.getByRole("button", {
        name: /export xlsx/i,
      }),
    ).toBeDisabled();
  });

  it("exports the current history entries", async () => {
    const user = userEvent.setup();

    vi.mocked(exportHistoryToExcel).mockResolvedValue();

    render(
      <HistoryExportButton
        entries={[entry]}
        filters={{
          projectId: "PRJ-001",
          confirmedBy: "",
        }}
      />,
    );

    await user.click(
      screen.getByRole("button", {
        name: /export xlsx/i,
      }),
    );

    expect(exportHistoryToExcel).toHaveBeenCalledWith(
      expect.objectContaining({
        entries: [entry],
        filters: {
          projectId: "PRJ-001",
          confirmedBy: "",
        },
      }),
    );
  });

  it("shows an error when export fails", async () => {
    const user = userEvent.setup();

    vi.mocked(exportHistoryToExcel).mockRejectedValue(
      new Error("Export failed."),
    );

    render(
      <HistoryExportButton
        entries={[entry]}
        filters={{
          projectId: "",
          confirmedBy: "",
        }}
      />,
    );

    await user.click(
      screen.getByRole("button", {
        name: /export xlsx/i,
      }),
    );

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Export failed.",
    );
  });
});
