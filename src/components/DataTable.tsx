import { useMemo, useState, type ReactNode } from "react";
import { cn } from "../lib/cn";

export type Column<T> = {
  key: string;
  header: string;
  /** Value used for sorting. Leave out to make the column unsortable. */
  sortValue?: (row: T) => string | number;
  render: (row: T) => ReactNode;
  align?: "left" | "right";
};

export type DataTableProps<T> = {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  emptyMessage?: string;
  caption?: string;
};

type Sort = { key: string; direction: "asc" | "desc" } | null;

/** A small sortable table for admin screens. */
export function DataTable<T>({ rows, columns, rowKey, emptyMessage = "Nothing here yet.", caption }: DataTableProps<T>) {
  const [sort, setSort] = useState<Sort>(null);

  const sorted = useMemo(() => {
    const column = columns.find((c) => c.key === sort?.key);
    if (!sort || !column?.sortValue) return rows;
    const value = column.sortValue;
    return [...rows].sort((a, b) => {
      const [x, y] = [value(a), value(b)];
      const result = x < y ? -1 : x > y ? 1 : 0;
      return sort.direction === "asc" ? result : -result;
    });
  }, [rows, columns, sort]);

  const toggle = (key: string) =>
    setSort((current) =>
      current?.key === key ? { key, direction: current.direction === "asc" ? "desc" : "asc" } : { key, direction: "asc" },
    );

  return (
    <div className="overflow-x-auto rounded-fui border border-fui-border">
      <table className="w-full border-collapse text-left text-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="bg-fui-muted text-fui-muted-foreground">
          <tr>
            {columns.map((column) => {
              const active = sort?.key === column.key;
              return (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={active ? (sort.direction === "asc" ? "ascending" : "descending") : undefined}
                  className={cn("px-4 py-2 font-medium", column.align === "right" && "text-right")}
                >
                  {column.sortValue ? (
                    <button type="button" onClick={() => toggle(column.key)} className="inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 font-[inherit] text-inherit">
                      {column.header}
                      <span aria-hidden="true">{active ? (sort.direction === "asc" ? "▲" : "▼") : "↕"}</span>
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-8 text-center text-fui-muted-foreground">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            sorted.map((row) => (
              <tr key={rowKey(row)} className="border-t border-fui-border">
                {columns.map((column) => (
                  <td key={column.key} className={cn("px-4 py-2", column.align === "right" && "text-right")}>
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
