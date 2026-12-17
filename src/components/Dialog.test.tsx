import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dialog } from "./Dialog";

test("opens as a modal named and described by its title and description", () => {
  render(
    <Dialog open onClose={() => {}} title="Delete tenant?" description="This cannot be undone.">
      body
    </Dialog>,
  );
  const dialog = screen.getByRole("dialog");
  expect(dialog).toHaveAttribute("open");
  expect(dialog).toHaveAccessibleName("Delete tenant?");
  expect(dialog).toHaveAccessibleDescription("This cannot be undone.");
});

test("closing the dialog calls onClose", async () => {
  const onClose = vi.fn();
  render(
    <Dialog open onClose={onClose} title="Confirm" footer={<button onClick={() => {}}>Keep</button>} />,
  );
  await userEvent.click(screen.getByRole("dialog")); // click lands on the backdrop area
  expect(onClose).toHaveBeenCalled();
});

test("stays closed when open is false", () => {
  render(<Dialog open={false} onClose={() => {}} title="Hidden" />);
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});
