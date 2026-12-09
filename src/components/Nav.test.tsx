import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Nav from "./Nav";

describe("Nav", () => {
  it("renders a navigation landmark", () => {
    render(<Nav />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });

  it("does not render the 'Robert Borden' name label", () => {
    render(<Nav />);
    expect(
      within(screen.getByRole("navigation")).queryByText(/robert borden/i)
    ).not.toBeInTheDocument();
  });

  it.each([
    ["Home", "/#home"],
    ["About", "/#about"],
    ["Education", "/#education"],
    ["Experience", "/#experience"],
    ["Projects", "/#projects"],
    ["Photos", "/#photos"],
    ["Expertise", "/#expertise"],
    ["3D Models", "/models"],
  ])("renders a %s link pointing to %s", (label, href) => {
    render(<Nav />);
    expect(screen.getByRole("link", { name: label })).toHaveAttribute(
      "href",
      href
    );
  });
});
