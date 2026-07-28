import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { EmptyState } from "./EmptyState";

describe("EmptyState", () => {
  it("renders its title and description", () => {
    render(
      <EmptyState
        title="No matching projects"
        description="Try clearing the filters."
      />,
    );

    expect(screen.getByText("No matching projects")).toBeInTheDocument();

    expect(screen.getByText("Try clearing the filters.")).toBeInTheDocument();
  });

  it("renders and executes its action", async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();

    render(
      <EmptyState
        title="No matching projects"
        description="Try clearing the filters."
        actionLabel="Clear filters"
        onAction={onAction}
      />,
    );

    await user.click(
      screen.getByRole("button", {
        name: /clear filters/i,
      }),
    );

    expect(onAction).toHaveBeenCalledOnce();
  });

  it("supports a custom action", () => {
    render(
      <EmptyState
        title="No projects"
        description="Nothing is available."
        action={<button>Custom action</button>}
      />,
    );

    expect(
      screen.getByRole("button", {
        name: /custom action/i,
      }),
    ).toBeInTheDocument();
  });
});
