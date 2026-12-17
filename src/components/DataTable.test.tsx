import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DataTable, type Column } from "./DataTable";

type Row = { id: string; name: string; units: number };
const rows: Row[] = [
  { id: "1", name: "Bern", units: 12 },
  { id: "2", name: "Aarau", units: 40 },
  { id: "3", name: "Chur", units: 7 },
];
const columns: Column<Row>[] = [
  { key: "name", header: "Name", sortValue: (r) => r.name, render: (r) => r.name },
  { key: "units", header: "Units", sortValue: (r) => r.units, render: (r) => r.units, align: "right" },
];

const names = () =>
  screen
    .getAllByRole("row")
    .slice(1)
    .map((row) => within(row).getAllByRole("cell")[0].textContent);

test("sorts ascending then descending", async () => {
  render(<DataTable rows={rows} columns={columns} rowKey={(r) => r.id} />);
  expect(names()).toEqual(["Bern", "Aarau", "Chur"]);

  await userEvent.click(screen.getByRole("button", { name: /Units/ }));
  expect(names()).toEqual(["Chur", "Bern", "Aarau"]);
  expect(screen.getByRole("columnheader", { name: /Units/ })).toHaveAttribute("aria-sort", "ascending");

  await userEvent.click(screen.getByRole("button", { name: /Units/ }));
  expect(names()).toEqual(["Aarau", "Bern", "Chur"]);
});

test("shows the empty message", () => {
  render(<DataTable rows={[]} columns={columns} rowKey={(r) => r.id} emptyMessage="No properties" />);
  expect(screen.getByText("No properties")).toBeInTheDocument();
});
