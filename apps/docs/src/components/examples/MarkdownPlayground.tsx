"use client";
import { useState } from "react";
import { Checkbox, Dropdown, Markdown } from "../../../../../packages/ui/src";
import { diagramPresets, diagramPresetLabels } from "./DiagramPlayground";
import { PlaygroundWorkspace } from "../workspace/PlaygroundWorkspace";
import { usePlaygroundDraft } from "../workspace/usePlaygroundDraft";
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
  whitespace: [
    "First line",
    "Second line, without a hard-break marker",
    "",
    "",
    "> Hello",
    ">> Nested hello",
    "> Hi",
    "",
    "```diagram",
    "flowchart TD",
    "A[Start] --> B[Finish]",
    "```",
    "",
    "",
    "",
    "Text after three empty lines.",
    "",
  ].join("\n"),
  class: "```diagram\n" + diagramPresets.class + "\n```",
  complex: "```diagram\n" + diagramPresets.complex + "\n```",
  state: "```diagram\n" + diagramPresets.state + "\n```",
  activity: "```diagram\n" + diagramPresets.activity + "\n```",
  deployment: "```diagram\n" + diagramPresets.deployment + "\n```",
  usecase: "```diagram\n" + diagramPresets.usecase + "\n```",
  dfd: "```diagram\n" + diagramPresets.dfd + "\n```",
};
export function useMarkdownWorkspace() {
  const draft = usePlaygroundDraft(
    "markdown",
    markdownPresets,
    "overview" as keyof typeof markdownPresets,
  );
  const [compact, setCompact] = useState(false);
  const [numbers, setNumbers] = useState(false);
  const [extensions, setExtensions] = useState(true);
  const [preserveWhitespace, setPreserveWhitespace] = useState(false);
  return {
    kind: "markdown" as const,
    source: draft.source,
    onSourceChange: draft.setSource,
    onReset: draft.reset,
    dirty: draft.dirty,
    toolbar: (
      <>
        <Dropdown
          label="Example preset"
          value={draft.preset}
          options={[
            { value: "overview", label: "Overview" },
            { value: "extensions", label: "Extensions" },
            { value: "math", label: "Math and diagrams" },
            { value: "whitespace", label: "Source whitespace" },
            ...(
              [
                "class",
                "complex",
                "state",
                "activity",
                "deployment",
                "usecase",
                "dfd",
              ] as const
            ).map((key) => ({ value: key, label: diagramPresetLabels[key] })),
          ]}
          onValueChange={(value) =>
            draft.setPreset(value as keyof typeof markdownPresets)
          }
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
        <Checkbox
          label="Preserve whitespace"
          checked={preserveWhitespace}
          onCheckedChange={setPreserveWhitespace}
        />
      </>
    ),
    children: (
      <Markdown
        content={draft.source}
        preserveWhitespace={preserveWhitespace}
        idPrefix="markdown-playground"
        variant={compact ? "compact" : "default"}
        codeOptions={{ lineNumbers: numbers }}
        extensions={{ directives: extensions }}
      />
    ),
  };
}
export function MarkdownPlayground() {
  const workspace = useMarkdownWorkspace();
  return <PlaygroundWorkspace {...workspace} />;
}
