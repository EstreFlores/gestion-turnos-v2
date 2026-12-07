import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ViewErrorBoundary } from "@/components/ViewErrorBoundary";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("ViewErrorBoundary", () => {
  it("shows a recoverable fallback without removing the surrounding app", async () => {
    const user = userEvent.setup();
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});
    let shouldThrow = true;

    function FlakyView() {
      if (shouldThrow) {
        throw new Error("Render failed");
      }

      return <p>Vista recuperada</p>;
    }

    render(
      <>
        <header>Agenda principal</header>
        <ViewErrorBoundary viewName="Citas">
          <FlakyView />
        </ViewErrorBoundary>
      </>,
    );

    expect(screen.getByText("Agenda principal")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent(
      "No se pudo mostrar Citas",
    );
    expect(consoleError).toHaveBeenCalled();

    shouldThrow = false;
    await user.click(screen.getByRole("button", { name: "Reintentar" }));

    expect(screen.getByText("Vista recuperada")).toBeInTheDocument();
    expect(screen.getByText("Agenda principal")).toBeInTheDocument();
  });
});
