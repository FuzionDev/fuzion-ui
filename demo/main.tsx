import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { Badge, Button, Card, DataTable, Dialog, Input, type Column } from "../src";

type Property = { id: string; address: string; units: number; status: "active" | "draft" };

const properties: Property[] = [
  { id: "1", address: "Bahnhofstrasse 12, Zürich", units: 24, status: "active" },
  { id: "2", address: "Rue du Rhône 5, Genève", units: 8, status: "draft" },
  { id: "3", address: "Via Nassa 30, Lugano", units: 15, status: "active" },
];

const columns: Column<Property>[] = [
  { key: "address", header: "Address", sortValue: (p) => p.address, render: (p) => p.address },
  { key: "units", header: "Units", sortValue: (p) => p.units, render: (p) => p.units, align: "right" },
  {
    key: "status",
    header: "Status",
    render: (p) => <Badge tone={p.status === "active" ? "success" : "neutral"}>{p.status}</Badge>,
  },
];

function Demo() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const invalid = email.length > 0 && !email.includes("@");

  return (
    <main style={{ maxWidth: 880, margin: "48px auto", padding: "0 24px", display: "grid", gap: 32, fontFamily: "system-ui" }}>
      <h1 style={{ fontSize: 28, fontWeight: 600 }}>fuzion-ui</h1>

      <Card title="Buttons" description="Five variants, three sizes and a loading state.">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger" onClick={() => setOpen(true)}>
            Delete…
          </Button>
          <Button loading>Saving</Button>
        </div>
      </Card>

      <Card title="Form field">
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          hint="Used for invoices only."
          error={invalid ? "Enter a valid email address." : undefined}
        />
      </Card>

      <DataTable caption="Properties" rows={properties} columns={columns} rowKey={(p) => p.id} />

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Delete this property?"
        description="Its units and documents are removed too. This cannot be undone."
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => setOpen(false)}>
              Delete
            </Button>
          </>
        }
      />
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
);
