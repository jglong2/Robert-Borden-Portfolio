import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import About from "./About";

describe("About", () => {
  it("renders an About heading", () => {
    render(<About />);
    expect(
      screen.getByRole("heading", { name: /about/i })
    ).toBeInTheDocument();
  });

  it("renders the section with id='about' for nav anchoring", () => {
    const { container } = render(<About />);
    expect(container.querySelector("#about")).toBeInTheDocument();
  });

  it("renders the bio content with exact resume facts", () => {
    render(<About />);
    expect(
      screen.getByText(/mechanical design, product development/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/solidworks/i)).toBeInTheDocument();
    expect(screen.getByText(/autodesk inventor/i)).toBeInTheDocument();
    expect(screen.getByText(/fsae organizations/i)).toBeInTheDocument();
  });

  it("does not render contact links (moved to the hero section)", () => {
    render(<About />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
