# fuzion-ui

Small, accessible React components for app and admin screens, styled with Tailwind CSS 4 and themed through CSS variables.

![Demo page](docs/demo.png)

## Components

| Component   | What it does                                                                 |
| ----------- | ---------------------------------------------------------------------------- |
| `Button`    | Five variants (primary, secondary, outline, ghost, danger), three sizes, loading state. Defaults to `type="button"`. |
| `Input`     | Label, hint and error text wired up with `aria-describedby` and `aria-invalid`. |
| `Badge`     | Status pills in five tones: neutral, primary, success, warning, danger.                            |
| `Card`      | Bordered container with optional title, description and footer.              |
| `Dialog`    | Built on the native `<dialog>`: the page behind is inert, and Escape or a backdrop click closes it. |
| `DataTable` | Typed columns with custom cell rendering, click-to-sort headers with `aria-sort`, empty state.          |

## Install

Not on npm yet. Install straight from GitHub (the `prepare` script builds it):

```bash
npm install github:FuzionDev/fuzion-ui
```

```tsx
import { Button, DataTable } from "fuzion-ui";
import "fuzion-ui/styles.css";
```

The stylesheet contains only Tailwind's theme and the utilities these components use. It has no CSS reset, so it will not change the rest of your app.

## Theming

Every colour and the corner radius come from CSS variables. Override them anywhere:

```css
:root {
  --fui-primary: oklch(0.55 0.18 150);
  --fui-radius: 0.25rem;
}
```

Available variables: `--fui-primary`, `--fui-primary-foreground`, `--fui-danger`, `--fui-border`, `--fui-muted`, `--fui-muted-foreground`, `--fui-radius`.

## Example

```tsx
import { Badge, DataTable, type Column } from "fuzion-ui";

type Property = { id: string; address: string; units: number; status: "active" | "draft" };

const columns: Column<Property>[] = [
  { key: "address", header: "Address", sortValue: (p) => p.address, render: (p) => p.address },
  { key: "units", header: "Units", sortValue: (p) => p.units, render: (p) => p.units, align: "right" },
  {
    key: "status",
    header: "Status",
    render: (p) => <Badge tone={p.status === "active" ? "success" : "neutral"}>{p.status}</Badge>,
  },
];

<DataTable rows={properties} columns={columns} rowKey={(p) => p.id} emptyMessage="No properties yet." />
```

A column is sortable when it has `sortValue`.

## Development

```bash
npm install
npm run dev        # demo page at http://localhost:5173
npm test           # Vitest + Testing Library
npm run typecheck
npm run build      # dist/index.js, dist/styles.css and type declarations
```

## Why it exists

We kept rebuilding the same buttons, forms, tables and confirm dialogs for every admin panel, often across several apps that needed to look the same. Sharing one small package keeps them consistent and lets each app keep its own brand colours.

Built by [FuzionDev](https://github.com/FuzionDev). We build and run web platforms for startups and teams.

## Licence

MIT
