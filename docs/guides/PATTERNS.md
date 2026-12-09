# Application patterns

Compose existing components rather than creating duplicate controls. The examples below are small, complete React components for composition and local state. They assume initialization and the shared stylesheet import are complete. Save each example in its own file under src and adjust the relative paths if needed. Application persistence, authentication, permissions and server APIs are intentionally left to the consuming app.

## Dashboard

Use Sidebar for grouped navigation, Card for summary metrics, Table for recent records, and XYChart for trends. Keep filters and navigation distinct from data.

```bash
npx softsurface-ui add sidebar card table xy-chart
```

```tsx
"use client";

import { Sidebar, SidebarContent, SidebarHeader, SidebarBrand } from "./components/ui/components/sidebar/Sidebar";
import { SidebarGroup } from "./components/ui/components/sidebar/SidebarGroup";
import { SidebarItem } from "./components/ui/components/sidebar/SidebarItem";
import { Card } from "./components/ui/components/card/Card";
import { Table } from "./components/ui/components/table/Table";
import { XYChart } from "./components/ui/components/charts/XYChart";

export default function Dashboard() {
  return (
    <div style={{ display: "flex", minHeight: 480, flexWrap: "wrap" }}>
      <Sidebar width={200} collapsible="none">
        <SidebarHeader><SidebarBrand>Studio</SidebarBrand></SidebarHeader>
        <SidebarContent aria-label="Workspace navigation">
          <SidebarGroup label="Workspace">
            <SidebarItem href="#dashboard" active>Dashboard</SidebarItem>
            <SidebarItem href="#activity">Activity</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <main id="dashboard" style={{ flex: "1 1 300px", minWidth: 0, display: "grid", gap: 16, padding: 16 }}>
        <Card><small>Open projects</small><h2>24</h2></Card>
        <XYChart source={"xychart\n  title Monthly requests\n  x-axis [Jan, Feb, Mar]\n  y-axis Requests 0 --> 100\n  bar [30, 52, 45]"} />
        <Card id="activity">
          <h2>Recent activity</h2>
          <Table columns={["Project", "Status"]}>
            <tr><td>Website</td><td>In review</td></tr>
            <tr><td>Portal</td><td>Complete</td></tr>
          </Table>
        </Card>
      </main>
    </div>
  );
}
```

## CRUD workspace

Use a searchable Table, Input for filtering, Button for the primary action, Dialog for creating or editing, and AlertDialog for destructive confirmation. Keep state outside the visual components.

```bash
npx softsurface-ui add table input button dialog alert-dialog
```

```tsx
"use client";

import { useState } from "react";
import { Table } from "./components/ui/components/table/Table";
import { Input } from "./components/ui/components/input/Input";
import { Button } from "./components/ui/components/button/Button";
import { Dialog } from "./components/ui/components/dialog/Dialog";
import { AlertDialog } from "./components/ui/components/alert-dialog/AlertDialog";

type Contact = { id: string; name: string };

export default function Contacts() {
  const [contacts, setContacts] = useState<Contact[]>([{ id: "1", name: "Alex Morgan" }]);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState<Contact | null>(null);
  const [removing, setRemoving] = useState<Contact | null>(null);
  const visible = contacts.filter(contact => contact.name.toLowerCase().includes(query.toLowerCase()));

  function save() {
    if (!draft?.name.trim()) return;
    const contact = { ...draft, name: draft.name.trim() };
    setContacts(old => old.some(item => item.id === contact.id)
      ? old.map(item => item.id === contact.id ? contact : item)
      : [...old, contact]);
    setDraft(null);
  }

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <Input aria-label="Search contacts" placeholder="Search contacts" value={query} onValueChange={setQuery} />
        <Button variant="primary" onClick={() => setDraft({ id: crypto.randomUUID(), name: "" })}>Create contact</Button>
      </div>
      <Table columns={["Name", "Actions"]}>
        {visible.map(contact => <tr key={contact.id}><td>{contact.name}</td><td>
          <Button size="sm" variant="ghost" onClick={() => setDraft({ ...contact })}>Edit</Button>
          <Button size="sm" variant="destructive" onClick={() => setRemoving(contact)}>Delete</Button>
        </td></tr>)}
        {!visible.length && <tr><td colSpan={2}>No matching contacts.</td></tr>}
      </Table>
      <Dialog title="Contact details" open={draft !== null} onOpenChange={open => { if (!open) setDraft(null); }}
        actions={<Button variant="primary" disabled={!draft?.name.trim()} onClick={save}>Save</Button>}>
        <Input aria-label="Contact name" value={draft?.name ?? ""} onValueChange={name => setDraft(old => old ? { ...old, name } : old)} />
      </Dialog>
      <AlertDialog title="Delete contact?" description="This removes the contact from the local list."
        open={removing !== null} onOpenChange={open => { if (!open) setRemoving(null); }}
        confirmLabel="Delete" onConfirm={() => {
          if (removing) setContacts(old => old.filter(contact => contact.id !== removing.id));
          setRemoving(null);
        }} />
    </div>
  );
}
```

## Settings and forms

Use semantic form submission and explicit labels. Do not save automatically on selection changes unless the application deliberately requires it.

```bash
npx softsurface-ui add form-field input select switch button card
```

```tsx
"use client";

import { useState } from "react";
import { Card } from "./components/ui/components/card/Card";
import { FormField } from "./components/ui/components/form-field/FormField";
import { Input } from "./components/ui/components/input/Input";
import { Select } from "./components/ui/components/select/Select";
import { Switch } from "./components/ui/components/switch/Switch";
import { Button } from "./components/ui/components/button/Button";

export default function Settings() {
  const [email, setEmail] = useState("alex@example.com");
  const [environment, setEnvironment] = useState("prod");
  const [notifications, setNotifications] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <Card style={{ maxWidth: 480 }}>
      <form style={{ display: "grid", gap: 16 }} onSubmit={event => {
        event.preventDefault();
        // Call the application's validated persistence layer here.
        setSaved(true);
      }} onChange={() => setSaved(false)}>
        <FormField label="Email address" htmlFor="settings-email">
          <Input id="settings-email" type="email" required value={email} onValueChange={setEmail} />
        </FormField>
        <Select label="Environment" value={environment} onValueChange={value => { setEnvironment(value); setSaved(false); }}
          options={[{ value: "prod", label: "Production" }, { value: "dev", label: "Development" }]} />
        <Switch label="Notifications" checked={notifications} onCheckedChange={checked => { setNotifications(checked); setSaved(false); }} />
        <Button variant="primary" type="submit">Save settings</Button>
        <p role="status">{saved ? "Settings accepted locally." : ""}</p>
      </form>
    </Card>
  );
}
```

## Editor workspace

Use Resizable to split CodeEditor and Markdown previews. Keep source in application state; compose only the editor actions you need.

```bash
npx softsurface-ui add resizable code-editor markdown button
```

```tsx
"use client";

import { useState } from "react";
import { Resizable, ResizablePanel, ResizableHandle } from "./components/ui/components/resizable/Resizable";
import { CodeEditor } from "./components/ui/components/code-editor/CodeEditor";
import { Markdown } from "./components/ui/components/markdown/Markdown";
import { Button } from "./components/ui/components/button/Button";

export default function EditorWorkspace() {
  const [source, setSource] = useState("# Project notes\n\nWrite here.");
  return (
    <Resizable style={{ width: "100%", height: 440 }}>
      <ResizablePanel defaultSize={45} minSize={25} style={{ minWidth: 0 }}>
        <CodeEditor aria-label="Markdown source" language="markdown" value={source}
          onValueChange={setSource} height="100%" toolbar={({ ready, openSearch }) =>
            <Button size="sm" variant="ghost" disabled={!ready} onClick={() => openSearch()}>Find</Button>} />
      </ResizablePanel>
      <ResizableHandle aria-label="Resize editor and preview" />
      <ResizablePanel defaultSize={55} minSize={25} style={{ minWidth: 0, overflow: "auto", padding: 16 }}>
        <Markdown aria-label="Live preview" content={source} preserveWhitespace />
      </ResizablePanel>
    </Resizable>
  );
}
```

For a diagram editor, replace the Markdown preview with Diagram and pass source text using the documented grammar. See [CodeEditor](/docs/components/code-editor), [Diagram](/docs/components/diagram) and [Markdown](/docs/markdown).

## Accessibility and verification

Check keyboard navigation, labels, focus feedback, validation, empty and error states, small screens and dark mode. Keep actual application persistence and security outside the UI primitives.
