import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Photos from "./Photos";

// BounceCards animates via gsap against real DOM nodes. jsdom doesn't need
// to exercise the animation itself for this test, so mock it the same way
// page.test.tsx mocks Aurora — keep the test focused on section wiring.
vi.mock("./BounceCards", () => ({
  default: (props: Record<string, unknown>) => (
    <div data-testid="bounce-cards" data-props={JSON.stringify(props)} />
  ),
}));

describe("Photos", () => {
  it("renders a Photos heading", () => {
    render(<Photos />);
    expect(
      screen.getByRole("heading", { name: /photos/i })
    ).toBeInTheDocument();
  });

  it("renders the section with id='photos' for nav anchoring", () => {
    const { container } = render(<Photos />);
    expect(container.querySelector("#photos")).toBeInTheDocument();
  });

  it("renders the BounceCards fan with the project images", () => {
    render(<Photos />);
    const props = JSON.parse(
      screen.getByTestId("bounce-cards").getAttribute("data-props") ?? "{}"
    );
    expect(props.images).toEqual([
      "/projects/auto-leveling-platform-1.png",
      "/projects/upper-a-arm-bracket-1.png",
      "/projects/jar-opener-4-final.png",
      "/projects/cantilever-beam-1.png",
    ]);
  });
});
