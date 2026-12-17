import { render, screen } from "@testing-library/react";
import { Input } from "./Input";

test("label is connected to the input", () => {
  render(<Input label="Email" />);
  expect(screen.getByLabelText("Email")).toBeInTheDocument();
});

test("error marks the field invalid and describes it", () => {
  render(<Input label="Email" hint="We never share it" error="Enter a valid email" />);
  const input = screen.getByLabelText("Email");
  expect(input).toHaveAttribute("aria-invalid", "true");
  expect(input).toHaveAccessibleDescription("We never share it Enter a valid email");
  expect(screen.getByRole("alert")).toHaveTextContent("Enter a valid email");
});
