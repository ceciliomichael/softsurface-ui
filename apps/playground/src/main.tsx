import { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Button,
  Card,
  Input,
  Dropdown,
  Switch,
  Badge,
  Dialog,
} from "../../../packages/ui/src";
import "../../../packages/ui/src/styles/tokens.css";
import "./style.css";
function App() {
  const [theme, setTheme] = useState(false);
  const [value, setValue] = useState("prod");
  const [enabled, setEnabled] = useState(true);
  const [open, setOpen] = useState(false);
  return (
    <main>
      <header>
        <h1>React playground</h1>
        <Switch
          label="Dark theme"
          checked={theme}
          onChange={(next) => {
            setTheme(next);
            document.documentElement.dataset.theme = next ? "dark" : "light";
          }}
        />
      </header>
      <p>
        Independent Vite application using editable React component sources.
      </p>
      <Card>
        <Badge tone="success">Connected</Badge>
        <h2>Project settings</h2>
        <label className="playground-field-label">
          Project name
          <Input defaultValue="Atlas Commerce" />
        </label>
        <Dropdown
          label="Environment"
          value={value}
          onChange={setValue}
          options={[
            { value: "prod", label: "Production" },
            { value: "dev", label: "Development" },
          ]}
        />
        <Switch label="Notifications" checked={enabled} onChange={setEnabled} />
        <Button variant="primary" onClick={() => setOpen(true)}>
          Save changes
        </Button>
        <Dialog
          title="Saved"
          open={open}
          onClose={() => setOpen(false)}
          actions={<Button onClick={() => setOpen(false)}>Close</Button>}
        >
          <p>Example changes saved locally for this preview.</p>
        </Dialog>
      </Card>
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
