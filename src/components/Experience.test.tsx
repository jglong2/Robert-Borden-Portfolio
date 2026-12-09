import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Experience from "./Experience";

describe("Experience", () => {
  it("renders an Experience heading", () => {
    render(<Experience />);
    expect(
      screen.getByRole("heading", { name: /experience/i })
    ).toBeInTheDocument();
  });

  it("renders the section with id='experience' for nav anchoring", () => {
    const { container } = render(<Experience />);
    expect(container.querySelector("#experience")).toBeInTheDocument();
  });

  it("renders Red Raider Racing and the EV27 auto-leveling platform work", () => {
    render(<Experience />);
    expect(screen.getByText(/red raider racing/i)).toBeInTheDocument();
    expect(screen.getByText(/ev27/i)).toBeInTheDocument();
  });

  it("renders Crimson Racing and the Upper A-Arm bracket work", () => {
    render(<Experience />);
    expect(screen.getByText(/crimson racing/i)).toBeInTheDocument();
    expect(
      screen.getByText(/first project completed independently/i)
    ).toBeInTheDocument();
  });

  it("honestly frames this as FSAE team/project experience, not formal employment", () => {
    render(<Experience />);
    expect(screen.getAllByText(/formula sae/i).length).toBeGreaterThan(0);
    expect(
      screen.getByText(/team and project experience/i)
    ).toBeInTheDocument();
  });
});
