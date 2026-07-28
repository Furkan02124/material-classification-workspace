import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ErrorState } from "./ErrorState";

describe("ErrorState", () => {
  it("displays the title and message", () => {
    render(
      <ErrorState
        title="Projects could not be loaded"
        message="The server did not respond."
      />,
    );

    expect(
      screen.getByText("Projects could not be loaded"),
    ).toBeInTheDocument();

    expect(screen.getByText("The server did not respond.")).toBeInTheDocument();
  });

  it("uses the default title", () => {
    render(<ErrorState message="Unexpected failure." />);

    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });

  it("does not show Retry without a handler", () => {
    render(<ErrorState message="Unexpected failure." />);

    expect(
      screen.queryByRole("button", {
        name: /retry/i,
      }),
    ).not.toBeInTheDocument();
  });

  it("calls the retry handler", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();

    render(<ErrorState message="Request failed." onRetry={onRetry} />);

    await user.click(
      screen.getByRole("button", {
        name: /retry/i,
      }),
    );

    expect(onRetry).toHaveBeenCalledOnce();
  });
});
