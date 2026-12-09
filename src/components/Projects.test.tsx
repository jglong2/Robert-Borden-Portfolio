import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Projects from "./Projects";

describe("Projects", () => {
  it("renders a Projects heading", () => {
    render(<Projects />);
    expect(
      screen.getByRole("heading", { name: /^projects$/i })
    ).toBeInTheDocument();
  });

  it("renders the section with id='projects' for nav anchoring", () => {
    const { container } = render(<Projects />);
    expect(container.querySelector("#projects")).toBeInTheDocument();
  });

  it("renders all four project titles", () => {
    render(<Projects />);
    expect(
      screen.getByRole("heading", {
        name: /auto-leveling cornering calibration platform/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /upper a-arm assembly bracket/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /redesigned jar opener/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /lightweight cantilever beam/i })
    ).toBeInTheDocument();
  });

  it("renders all 12 project images with descriptive alt text and correct sources", () => {
    render(<Projects />);
    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(12);

    const isoView = screen.getByAltText(
      /isometric assembled view of the auto-leveling cornering calibration platform/i
    );
    expect(isoView.getAttribute("src")).toContain(
      encodeURIComponent("/projects/auto-leveling-platform-1.png")
    );

    const hiddenPanelsView = screen.getByAltText(
      /view with the top platform and some side panels turned off/i
    );
    expect(hiddenPanelsView).toBeInTheDocument();

    const feaView = screen.getByAltText(
      /fea von mises stress plot of the upper a-arm assembly bracket/i
    );
    expect(feaView).toBeInTheDocument();

    const massPropertiesView = screen.getByAltText(
      /mass and physical properties readout showing 0\.032 lb mass/i
    );
    expect(massPropertiesView).toBeInTheDocument();
  });

  it("renders the tool used for each project", () => {
    render(<Projects />);
    expect(screen.getAllByText(/solidworks/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/autodesk inventor/i)).toBeInTheDocument();
  });

  it("describes the jar opener's FEA methodology accurately", () => {
    render(<Projects />);
    expect(
      screen.getByText(/one per jar-slot fixture constraint/i)
    ).toBeInTheDocument();
  });

  it("describes the cantilever beam's result accurately", () => {
    render(<Projects />);
    expect(screen.getByText(/0\.032 lb/i)).toBeInTheDocument();
    expect(screen.getByText(/2nd lightest/i)).toBeInTheDocument();
  });
});
