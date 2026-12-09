import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Expertise from "./Expertise";

describe("Expertise", () => {
  it("renders an Expertise heading", () => {
    render(<Expertise />);
    expect(
      screen.getByRole("heading", { name: /expertise/i })
    ).toBeInTheDocument();
  });

  it("renders the section with id='expertise' for nav anchoring", () => {
    const { container } = render(<Expertise />);
    expect(container.querySelector("#expertise")).toBeInTheDocument();
  });

  it("lists the CAD tools and FEA/simulation skills", () => {
    render(<Expertise />);
    expect(screen.getByText(/solidworks/i)).toBeInTheDocument();
    expect(screen.getByText(/autodesk inventor/i)).toBeInTheDocument();
    expect(screen.getByText(/von mises stress/i)).toBeInTheDocument();
  });

  it("lists the stated interest areas", () => {
    render(<Expertise />);
    expect(screen.getByText(/energy systems/i)).toBeInTheDocument();
  });
});
