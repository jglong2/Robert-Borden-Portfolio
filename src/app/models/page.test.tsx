import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ModelsPage from "./page";

vi.mock("@/components/CadModelExplorer", () => ({
  default: () => <div data-testid="cad-model-explorer" />,
}));

describe("Models page", () => {
  it("renders the page heading", () => {
    render(<ModelsPage />);
    expect(
      screen.getByRole("heading", { name: /3d cad models/i })
    ).toBeInTheDocument();
  });

  it("renders the nav bar", () => {
    render(<ModelsPage />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });

  it("renders a link back to the homepage projects section", () => {
    render(<ModelsPage />);
    expect(
      screen.getByRole("link", { name: /back to projects/i })
    ).toHaveAttribute("href", "/#projects");
  });

  it("renders the CAD model explorer", () => {
    render(<ModelsPage />);
    expect(screen.getByTestId("cad-model-explorer")).toBeInTheDocument();
  });
});
