import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Home from "./page";

// Aurora renders WebGL via the `ogl` library, which has no canvas context
// in jsdom. Mock it so the homepage test focuses on content and wiring,
// not WebGL rendering (that's outside what jsdom can exercise).
vi.mock("@/components/Aurora", () => ({
  default: (props: Record<string, unknown>) => (
    <div data-testid="aurora-canvas" data-props={JSON.stringify(props)} />
  ),
}));

// BounceCards (rendered inside Photos) animates via gsap against real DOM
// nodes. Mock it here too, same rationale as the Aurora mock above.
vi.mock("@/components/BounceCards", () => ({
  default: (props: Record<string, unknown>) => (
    <div data-testid="bounce-cards" data-props={JSON.stringify(props)} />
  ),
}));

describe("Home page", () => {
  it("renders Robert Borden's name as a heading", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { name: /robert borden/i })
    ).toBeInTheDocument();
  });

  it("renders the headshot photo with descriptive alt text", () => {
    render(<Home />);
    expect(
      screen.getByRole("img", { name: /robert borden/i })
    ).toBeInTheDocument();
  });

  it("renders the subtitle with title and university", () => {
    render(<Home />);
    expect(
      screen.getByText(/mechanical engineering student · texas tech university/i)
    ).toBeInTheDocument();
  });

  it("renders an accessible email icon link in the hero", () => {
    render(<Home />);
    expect(
      screen.getByRole("link", { name: /email robert borden/i })
    ).toHaveAttribute("href", "mailto:Robertborden333@gmail.com");
  });

  it("renders an accessible LinkedIn icon link in the hero", () => {
    render(<Home />);
    expect(
      screen.getByRole("link", { name: /robert borden on linkedin/i })
    ).toHaveAttribute("href", "https://www.linkedin.com/in/robert-borden3/");
  });

  it("renders a Download Resume link that opens the resume PDF in a new tab", () => {
    render(<Home />);
    const link = screen.getByRole("link", { name: /download resume/i });
    expect(link).toHaveAttribute(
      "href",
      "/Robert%20Borden%20Resume(TxTech)%205-17.pdf"
    );
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer");
  });

  it("renders the Aurora background container", () => {
    render(<Home />);
    expect(screen.getByTestId("aurora-background")).toBeInTheDocument();
    expect(screen.getByTestId("aurora-canvas")).toBeInTheDocument();
  });

  it("passes the requested Aurora color stops, amplitude, and blend props", () => {
    render(<Home />);
    const props = JSON.parse(
      screen.getByTestId("aurora-canvas").getAttribute("data-props") ?? "{}"
    );
    expect(props.colorStops).toEqual(["#84CC16", "#3B82F6", "#A855F7"]);
    expect(props.amplitude).toBe(0.5);
    expect(props.blend).toBe(0.3);
  });

  it("renders the nav bar and every section below the hero", () => {
    render(<Home />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /^about$/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /^education$/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /^experience$/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /^projects$/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /^photos$/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /^expertise$/i })
    ).toBeInTheDocument();
  });
});
