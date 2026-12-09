import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import CadModelExplorer from "./CadModelExplorer";
import { CAD_MODELS } from "@/lib/models-data";

vi.mock("./ModelViewer", () => ({
  default: (props: Record<string, unknown>) => (
    <div data-testid="model-viewer-mock" data-props={JSON.stringify(props)} />
  ),
}));

describe("CadModelExplorer", () => {
  it("renders a picker entry for every CAD model", async () => {
    render(<CadModelExplorer />);
    await screen.findByTestId("model-viewer-mock");
    for (const model of CAD_MODELS) {
      expect(screen.getAllByText(model.title).length).toBeGreaterThan(0);
    }
  });

  it("shows the first model's details and passes its src to the viewer by default", async () => {
    render(<CadModelExplorer />);
    const viewer = await screen.findByTestId("model-viewer-mock");
    const props = JSON.parse(viewer.getAttribute("data-props") ?? "{}");
    expect(props.src).toBe(CAD_MODELS[0].modelSrc);
    expect(
      screen.getByRole("heading", { name: CAD_MODELS[0].title })
    ).toBeInTheDocument();
  });

  it("switches the displayed model when a different project button is clicked", async () => {
    render(<CadModelExplorer />);
    await screen.findByTestId("model-viewer-mock");

    const target = CAD_MODELS[1];
    fireEvent.click(screen.getByRole("button", { name: target.title }));

    const viewer = await screen.findByTestId("model-viewer-mock");
    const props = JSON.parse(viewer.getAttribute("data-props") ?? "{}");
    expect(props.src).toBe(target.modelSrc);
    expect(
      screen.getByRole("heading", { name: target.title })
    ).toBeInTheDocument();
  });
});
