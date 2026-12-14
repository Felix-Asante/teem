import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Field } from "./field";

describe("Field", () => {
  it("links the label to the input", () => {
    render(<Field label="Your name" />);
    expect(screen.getByLabelText("Your name")).toBeInstanceOf(HTMLInputElement);
  });

  it("marks the input invalid and describes it with the error", () => {
    render(<Field label="Handle" error="That handle is taken." />);
    const input = screen.getByLabelText("Handle");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("That handle is taken.");
  });

  it("is not invalid without an error", () => {
    render(<Field label="Handle" />);
    expect(screen.getByLabelText("Handle")).not.toHaveAttribute("aria-invalid");
  });
});
