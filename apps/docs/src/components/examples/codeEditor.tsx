"use client";
import { useState } from "react";
import {
  CodeEditor,
  CodeCopy,
  IconButton,
  Tooltip,
  type CodeEditorControls,
  Checkbox,
  Dropdown,
  Slider,
  Button,
} from "../../../../../packages/ui/src";
import { LuSearch, LuMaximize2, LuMinimize2 } from "react-icons/lu";
import type { ComponentExample } from "./types";
import type { CustomizationExamples } from "./customizationTypes";

const example = [
  "export function createProject(name: string) {",
  "  const project = { name, ready: true };",
  "",
  "  return project;",
  "}",
  "",
  "// Try selecting across the blank line.",
  "const workspace = createProject('Studio');",
].join("\n");

function EditorActions({ controls }: { controls: CodeEditorControls }) {
  return (
    <>
      <Tooltip content="Find and replace">
        <IconButton
          label="Find and replace"
          size="sm"
          variant="ghost"
          disabled={!controls.ready || controls.disabled}
          onClick={() =>
            controls.searchOpen ? controls.closeSearch() : controls.openSearch()
          }
        >
          <LuSearch />
        </IconButton>
      </Tooltip>
      <Tooltip
        content={controls.expanded ? "Exit fullscreen editor" : "Expand editor"}
      >
        <IconButton
          label={controls.expanded ? "Exit fullscreen editor" : "Expand editor"}
          size="sm"
          variant="ghost"
          disabled={!controls.ready || controls.disabled}
          onClick={() => controls.setExpanded(!controls.expanded)}
        >
          {controls.expanded ? <LuMinimize2 /> : <LuMaximize2 />}
        </IconButton>
      </Tooltip>
    </>
  );
}

function Preview() {
  return (
    <CodeEditor
      aria-label="Example code editor"
      defaultValue={example}
      language="typescript"
      filename="project.ts"
      height={310}
      toolbar={(controls) => <EditorActions controls={controls} />}
    />
  );
}

function Customization() {
  const [value, setValue] = useState(example);
  const [language, setLanguage] = useState("typescript");
  const [numbers, setNumbers] = useState(true);
  const [wrap, setWrap] = useState(false);
  const [syntax, setSyntax] = useState(true);
  const [search, setSearch] = useState(true);
  const [activeLine, setActiveLine] = useState(true);
  const [toolbar, setToolbar] = useState(true);
  const [status, setStatus] = useState(true);
  const [readOnly, setReadOnly] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [customActions, setCustomActions] = useState(true);
  const [fontSize, setFontSize] = useState(13);
  const [fontFamily, setFontFamily] = useState("default");
  const [lineHeight, setLineHeight] = useState(20);
  const [height, setHeight] = useState(310);
  const [padding, setPadding] = useState(6);
  const [tabSize, setTabSize] = useState(2);
  const [selection, setSelection] = useState("default");
  const [background, setBackground] = useState("default");
  const options = (values: string[]) =>
    values.map((value) => ({ value, label: value }));
  return (
    <div style={{ display: "grid", gap: 12, width: "100%", minWidth: 0 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,140px),1fr))",
          gap: 8,
        }}
      >
        <Dropdown
          label="Language"
          value={language}
          options={options([
            "typescript",
            "javascript",
            "markdown",
            "json",
            "python",
            "text",
          ])}
          onValueChange={setLanguage}
        />
        <Dropdown
          label="Tab size"
          value={String(tabSize)}
          options={options(["2", "4", "8"])}
          onValueChange={(v) => setTabSize(Number(v))}
        />
        <Dropdown
          label="Font family"
          value={fontFamily}
          options={options([
            "default",
            "Consolas, monospace",
            "Courier New, monospace",
            "JetBrains Mono, monospace",
          ])}
          onValueChange={setFontFamily}
        />
        <Dropdown
          label="Selection color"
          value={selection}
          options={options(["default", "#527DAD", "#4F947B", "#A87592"])}
          onValueChange={setSelection}
        />
        <Dropdown
          label="Background"
          value={background}
          options={options(["default", "var(--ss-panel-2)", "var(--ss-input)"])}
          onValueChange={setBackground}
        />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {(
          [
            ["Line numbers", numbers, setNumbers],
            ["Word wrap", wrap, setWrap],
            ["Syntax highlighting", syntax, setSyntax],
            ["Find and replace", search, setSearch],
            ["Active line", activeLine, setActiveLine],
            ["Toolbar", toolbar, setToolbar],
            ["Status bar", status, setStatus],
            ["Custom actions", customActions, setCustomActions],
            ["Read only", readOnly, setReadOnly],
            ["Disabled", disabled, setDisabled],
          ] as const
        ).map(([label, checked, onChange]) => (
          <Checkbox
            key={label}
            label={label}
            checked={checked}
            onCheckedChange={onChange}
          />
        ))}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,140px),1fr))",
          gap: 12,
        }}
      >
        <Slider
          label="Font size"
          min={11}
          max={20}
          value={fontSize}
          onValueChange={setFontSize}
        />
        <Slider
          label="Line height"
          min={16}
          max={32}
          value={lineHeight}
          onValueChange={setLineHeight}
        />
        <Slider
          label="Editor height"
          min={180}
          max={480}
          value={height}
          onValueChange={setHeight}
        />
        <Slider
          label="Vertical padding"
          min={0}
          max={24}
          value={padding}
          onValueChange={setPadding}
        />
      </div>
      <CodeEditor
        aria-label="Custom code editor"
        value={value}
        onValueChange={setValue}
        language={language}
        lineNumbers={numbers}
        syntaxHighlighting={syntax}
        findReplace={search}
        highlightActiveLine={activeLine}
        wordWrap={wrap}
        showToolbar={toolbar}
        showStatusBar={status}
        toolbar={
          customActions
            ? (controls) => (
                <>
                  {search && <EditorActions controls={controls} />}
                  <CodeCopy
                    code={controls.value}
                    disabled={controls.disabled}
                  />
                  <Button
                    size="sm"
                    variant="ghost"
                    disabled={controls.readOnly || controls.disabled}
                    onClick={() => setValue(example)}
                  >
                    Reset source
                  </Button>
                </>
              )
            : undefined
        }
        readOnly={readOnly}
        disabled={disabled}
        fontFamily={fontFamily === "default" ? undefined : fontFamily}
        fontSize={fontSize}
        lineHeight={Math.max(fontSize + 2, lineHeight)}
        height={height}
        padding={padding}
        tabSize={tabSize}
        selectionColor={
          selection === "default"
            ? undefined
            : `color-mix(in srgb, var(--ss-code-surface), ${selection} 22%)`
        }
        inactiveSelectionColor={
          selection === "default"
            ? undefined
            : `color-mix(in srgb, var(--ss-code-surface), ${selection} 12%)`
        }
        background={background === "default" ? undefined : background}
      />
      <Button size="sm" variant="ghost" onClick={() => setValue(example)}>
        Reset example
      </Button>
    </div>
  );
}

export const codeEditorExamples: ComponentExample[] = [
  {
    id: "code-editor",
    name: "Code Editor",
    group: "Forms",
    description:
      "A Monaco-powered source editor with connected multiline selection, shared syntax highlighting, compact navigation and built-in FindReplace.",
    Preview,
    code: `<CodeEditor
  aria-label="Project source"
  filename="project.ts"
  language="typescript"
  defaultValue={"export const project = { name: 'Studio' };\\n\\n// Select multiple lines"}
  height={310}
  toolbar={({ openSearch, ready }) => (
    <Button size="sm" variant="ghost" disabled={!ready} onClick={() => openSearch()}>
      Find
    </Button>
  )}
/>`,
    api: [
      ["value / defaultValue", "string", "empty"],
      ["onValueChange", "(value: string) => void", "optional"],
      ["language / filename", "string", "inferred / text"],
      ["height", "number | CSS length", "320"],
      ["onEditorMount", "(editor: IStandaloneCodeEditor) => void", "optional"],
      ["readOnly / disabled / autoFocus", "boolean", "false"],
    ],
  },
];

export const codeEditorCustomizations: CustomizationExamples = {
  "code-editor": {
    Preview: Customization,
    code: `<CodeEditor
  aria-label="Custom editor"
  filename="notes.md"
  defaultValue={"# Workspace\\n\\nSelect across lines.\\nContinue editing."}
  language="markdown"
  lineNumbers
  syntaxHighlighting
  findReplace
  highlightActiveLine
  wordWrap
  tabSize={2}
  fontFamily="Consolas, monospace"
  fontSize={14}
  lineHeight={22}
  padding={8}
  height={300}
  selectionColor="color-mix(in srgb, var(--ss-code-surface), #527dad 22%)"
  inactiveSelectionColor="color-mix(in srgb, var(--ss-code-surface), #527dad 12%)"
  showToolbar
  showStatusBar
  toolbar={({ value, expanded, setExpanded, ready, disabled }) => (
    <>
      <CodeCopy code={value} disabled={disabled} />
      <Button size="sm" variant="ghost" disabled={!ready || disabled}
        onClick={() => setExpanded(!expanded)}>
        {expanded ? "Exit fullscreen" : "Expand"}
      </Button>
    </>
  )}
/>
<CodeEditor aria-label="Read-only code" defaultValue="Read only" readOnly showToolbar={false} showStatusBar={false} height={120}/>`,
    api: [
      [
        "lineNumbers / syntaxHighlighting / findReplace / highlightActiveLine",
        "boolean",
        "true",
      ],
      ["wordWrap", "boolean", "false"],
      ["fontFamily", "CSS font-family string", "--ss-font-code"],
      [
        "tabSize / fontSize / lineHeight / padding",
        "number",
        "2 / 13 / 20 / 6",
      ],
      ["showToolbar / showStatusBar", "boolean", "true"],
      [
        "background / selectionColor / inactiveSelectionColor",
        "CSS color",
        "theme default",
      ],
      [
        "toolbar",
        "ReactNode | (controls: CodeEditorControls) => ReactNode",
        "optional; no preset actions",
      ],
    ],
    note: "All toolbar actions are supplied by the application, including those in these examples. Use the render callback to receive value, ready, readOnly, disabled, searchOpen, expanded, focus, openSearch, closeSearch and setExpanded. Read-only attempts show SoftSurface-styled feedback near the cursor and preserve screen-reader announcements. Disabled editors and their toolbar actions are inert. Ctrl/Cmd+F opens FindReplace; Ctrl/Cmd+H opens replacement. Ctrl+M toggles Tab focus mode. Monaco is loaded locally on demand; Textarea remains a normal multiline form input.",
  },
};
