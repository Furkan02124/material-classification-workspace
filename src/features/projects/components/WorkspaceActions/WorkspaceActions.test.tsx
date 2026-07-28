import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { WorkspaceActions } from "./WorkspaceActions";

describe("WorkspaceActions", () => {
  it("calls the back action", async () => {
    const user = userEvent.setup();
    const onBack = vi.fn();

    render(
      <WorkspaceActions
        canReview={false}
        isSaving={false}
        validationErrorCount={1}
        onBack={onBack}
        onReview={vi.fn()}
      />,
    );

    await user.click(
      screen.getByRole("button", {
        name: /back to projects/i,
      }),
    );

    expect(onBack).toHaveBeenCalledOnce();
  });

  it("disables review while saving", () => {
    render(
      <WorkspaceActions
        canReview={false}
        isSaving
        validationErrorCount={0}
        onBack={vi.fn()}
        onReview={vi.fn()}
      />,
    );

    expect(
      screen.getByRole("button", {
        name: /review changes/i,
      }),
    ).toBeDisabled();

    expect(
      screen.getByText(/wait until the draft finishes saving/i),
    ).toBeInTheDocument();
  });

  it("disables review when validation errors exist", () => {
    render(
      <WorkspaceActions
        canReview={false}
        isSaving={false}
        validationErrorCount={2}
        onBack={vi.fn()}
        onReview={vi.fn()}
      />,
    );

    expect(
      screen.getByRole("button", {
        name: /review changes/i,
      }),
    ).toBeDisabled();

    expect(
      screen.getByText(/resolve all validation errors/i),
    ).toBeInTheDocument();
  });

  it("calls review when the workspace is valid", async () => {
    const user = userEvent.setup();
    const onReview = vi.fn();

    render(
      <WorkspaceActions
        canReview
        isSaving={false}
        validationErrorCount={0}
        onBack={vi.fn()}
        onReview={onReview}
      />,
    );

    await user.click(
      screen.getByRole("button", {
        name: /review changes/i,
      }),
    );

    expect(onReview).toHaveBeenCalledOnce();
  });
});
