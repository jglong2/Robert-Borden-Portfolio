import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Education from "./Education";

describe("Education", () => {
  it("renders an Education heading", () => {
    render(<Education />);
    expect(
      screen.getByRole("heading", { name: /education/i })
    ).toBeInTheDocument();
  });

  it("renders the section with id='education' for nav anchoring", () => {
    const { container } = render(<Education />);
    expect(container.querySelector("#education")).toBeInTheDocument();
  });

  it("renders Texas Tech University, the major, and the GPA", () => {
    render(<Education />);
    expect(screen.getByText(/texas tech university/i)).toBeInTheDocument();
    expect(screen.getByText(/mechanical engineering/i)).toBeInTheDocument();
    expect(screen.getByText(/4\.0\/4\.0/)).toBeInTheDocument();
  });
});
