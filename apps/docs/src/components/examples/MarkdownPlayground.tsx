"use client";
import { useState } from "react";
import {
  Button,
  Checkbox,
  Dropdown,
  Markdown,
  Textarea,
} from "../../../../../packages/ui/src";
import { diagramPresets, diagramPresetLabels } from "./DiagramPlayground";

export const markdownPresets = {
  overview: [
    "# Project notes",
    "",
    "A quiet, reusable content system with **SoftSurfaceUI**.",
    "",
    "- [x] Set up the project",
    "- [ ] Review the documentation",
    "",
    "> [!TIP]",
    "> Try editing this example.",
    "",
    "| Component | Status |",
    "| --- | --- |",
    "| Markdown | Ready |",
    "| CodeBlock | Ready |",
    "",
    "```tsx filename=App.tsx lineNumbers {2}",
    "export function App() {",
    "  return <Button>Save</Button>;",
    "}",
    "```",
  ].join("\n"),
  extensions: [
    "# Rich content",
    "",
    "::toc",
    "",
    "::::tabs[Install]",
    ":::tab[pnpm]",
    "```bash",
    "pnpm add example",
    "```",
    ":::",
    ":::tab[npm]",
    "```bash",
    "npm install example",
    "```",
    ":::",
    "::::",
    "",
    ":::details[Advanced settings]",
    "Use :kbd[Ctrl+K] to search. :badge[Stable]{tone=success}",
    ":::",
    "",
    "::::steps",
    ":::step[Initialize]",
    "Configure the app.",
    ":::",
    ":::step[Render]",
    "Display your Markdown.",
    ":::",
    "::::",
  ].join("\n"),
  math: [
    "# Math and diagrams",
    "",
    "Inline math: $a^2+b^2=c^2$.",
    "",
    "$$",
    "\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}",
    "$$",
    "",
    "```diagram",
    "flowchart TD",
    "  A[Start Process] --> B{Is Valid?}",
    "  B -->|Yes| C[Save Data]",
    "  B -->|No| D[Show Error]",
    "  C --> E[(Database)]",
    "  E --> F((End))",
    "  D --> A",
    "```",
  ].join("\n"),
  class: "```diagram\n" + diagramPresets.class + "\n```",
  complex: "```diagram\n" + diagramPresets.complex + "\n```",
  state: "```diagram\n" + diagramPresets.state + "\n```",
  usecase: "```diagram\n" + diagramPresets.usecase + "\n```",
};
export function MarkdownPlayground() {
  const [preset, setPreset] =
    useState<keyof typeof markdownPresets>("overview");
  const [content, setContent] = useState(markdownPresets.overview);
  const [compact, setCompact] = useState(false);
  const [numbers, setNumbers] = useState(false);
  const [extensions, setExtensions] = useState(true);
  return (
    <div className="markdown-playground">
      <div className="markdown-playground-toolbar">
        <Dropdown
          label="Example preset"
          value={preset}
          options={[
            { value: "overview", label: "Overview" },
            { value: "extensions", label: "Extensions" },
            { value: "math", label: "Math and diagrams" },
            ...(["class", "complex", "state", "usecase"] as const).map(
              (key) => ({ value: key, label: diagramPresetLabels[key] }),
            ),
          ]}
          onValueChange={(value) => {
            const next = value as keyof typeof markdownPresets;
            setPreset(next);
            setContent(markdownPresets[next]);
          }}
        />
        <Checkbox
          label="Compact"
          checked={compact}
          onCheckedChange={setCompact}
        />
        <Checkbox
          label="Line numbers"
          checked={numbers}
          onCheckedChange={setNumbers}
        />
        <Checkbox
          label="Directives"
          checked={extensions}
          onCheckedChange={setExtensions}
        />
        <Button
          size="sm"
          variant="ghost"
          onClick={() => setContent(markdownPresets[preset])}
        >
          Reset
        </Button>
      </div>
      <div className="markdown-playground-grid">
        <div className="markdown-playground-editor">
          <strong>Markdown source</strong>
          <Textarea
            aria-label="Markdown source"
            value={content}
            onValueChange={setContent}
            rows={20}
          />
        </div>
        <div className="markdown-playground-preview">
          <strong>Preview</strong>
          <Markdown
            content={content}
            idPrefix="markdown-playground"
            variant={compact ? "compact" : "default"}
            codeOptions={{ lineNumbers: numbers }}
            extensions={{ directives: extensions }}
          />
        </div>
      </div>
    </div>
  );
}
