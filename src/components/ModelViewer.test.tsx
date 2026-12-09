import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ModelViewer from "./ModelViewer";

vi.mock("@google/model-viewer", () => ({}));

describe("ModelViewer", () => {
  it("renders a model-viewer element with the given src, alt, and poster", () => {
    const { container } = render(
      <ModelViewer
        src="/models/test.glb"
        alt="Test model"
        poster="/projects/test.png"
      />
    );
    const el = container.querySelector("model-viewer");
    expect(el).not.toBeNull();
    expect(el).toHaveAttribute("src", "/models/test.glb");
    expect(el).toHaveAttribute("alt", "Test model");
    expect(el).toHaveAttribute("poster", "/projects/test.png");
  });

  it("shows a fallback message once the model-viewer reports a load error", () => {
    const { container } = render(
      <ModelViewer src="/models/missing.glb" alt="Missing model" />
    );
    const el = container.querySelector("model-viewer");
    expect(el).not.toBeNull();
    act(() => {
      el!.dispatchEvent(new Event("error"));
    });
    expect(screen.getByText(/no 3d model found/i)).toBeInTheDocument();
  });
});
