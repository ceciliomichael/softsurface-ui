"use client";
import {
  Markdown,
  CodeBlock,
  Dropdown,
  Checkbox,
} from "../../../../../packages/ui/src";
import { useState } from "react";
import type { CustomizationExamples } from "./customizationTypes";

function MarkdownVariants() {
  const [size, setSize] = useState<"sm" | "md" | "lg">("md");
  const [variant, setVariant] = useState<"default" | "compact">("default");
  const [numbers, setNumbers] = useState(false);
  const [preserveWhitespace, setPreserveWhitespace] = useState(false);
  return (
    <div className="example-stack" style={{ width: "100%", minWidth: 0 }}>
      <div
        style={{
          display: "flex",
          gap: 8,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <Dropdown
          label="Reading size"
          value={size}
          options={["sm", "md", "lg"].map((value) => ({ value, label: value }))}
          onValueChange={(value) => setSize(value as typeof size)}
        />
        <Dropdown
          label="Density"
          value={variant}
          options={["default", "compact"].map((value) => ({
            value,
            label: value,
          }))}
          onValueChange={(value) => setVariant(value as typeof variant)}
        />
        <Checkbox
          label="Line numbers"
          checked={numbers}
          onCheckedChange={setNumbers}
        />
        <Checkbox
          label="Preserve whitespace"
          checked={preserveWhitespace}
          onCheckedChange={setPreserveWhitespace}
        />
      </div>
      <Markdown
        content={
          "## Reading density\n\nCompare the shared type scale.\nA new source line.\n\n\n> Hello\n>> Nested hello\n> Hi\n\n- First item\n- Second item\n\n```js\nconst ready = true;\nconsole.log(ready);\n```"
        }
        size={size}
        variant={variant}
        preserveWhitespace={preserveWhitespace}
        codeOptions={{ lineNumbers: numbers }}
      />
    </div>
  );
}
export const markdownCustomizations: CustomizationExamples = {
  markdown: {
    Preview: MarkdownVariants,
    code: '<Markdown content={"# Heading\\n\\nText\\nNext line\\n\\n\\n> Hello\\n>> Nested hello\\n> Hi"} preserveWhitespace size="lg" variant="compact" codeOptions={{ lineNumbers: true }} tableOptions={{ density: "compact", variant: "striped" }} />',
    api: [
      ["size", "sm | md | lg", "md"],
      ["variant", "default | compact", "default"],
      ["preserveWhitespace", "boolean", "false"],
    ],
    note: "Enable Preserve whitespace to keep source line breaks, exact blank-line spacing and explicit quote nesting. Standard rendering is the default. Reading density sets the line height, while reused controls keep their normal geometry.",
  },
  "code-block": {
    Preview: () => (
      <div className="example-stack" style={{ width: "100%", minWidth: 0 }}>
        <CodeBlock
          filename="App.tsx"
          code={"export function App() {\n  return <Button>Save</Button>;\n}"}
          lineNumbers
        />
        <CodeBlock language="js" code="const ready = true;" />
        <CodeBlock language="python" code={'print("Hello, world!")'} />
        <CodeBlock
          language="diff"
          code={"+ added\n- removed\n  unchanged"}
          lineNumbers
          highlightLines={[3]}
        />
        <CodeBlock
          code="A long line can wrap instead of scrolling horizontally."
          wrap
          showHeader={false}
        />
      </div>
    ),
    code: '<CodeBlock filename="App.tsx" code={"export function App() {\\n  return \\u003cButton>Save\\u003c/Button>;\\n}"} lineNumbers />\n<CodeBlock language="js" code="const ready = true;" />\n<CodeBlock language="python" code={\'print("Hello, world!")\'} />\n<CodeBlock code={"+ added\\n- removed"} language="diff" lineNumbers highlightLines={[2]} />\n<CodeBlock code="Wrapped plain text" wrap showHeader={false} />',
    api: [
      ["wrap", "boolean", "false"],
      ["diff", "boolean", "false"],
    ],
    note: "Language aliases and filenames automatically resolve the appropriate icon. Explicit language metadata takes precedence for syntax highlighting.",
  },
  "markdown-table": {
    Preview: () => (
      <div className="example-stack" style={{ width: "100%" }}>
        {(["default", "striped", "outline", "flat"] as const).map((variant) => (
          <Markdown
            key={variant}
            content={
              "| Name | Status |\n| --- | --- |\n| Atlas | Ready |\n| Nova | Active |"
            }
            tableOptions={{ variant }}
          />
        ))}
      </div>
    ),
    code: '<Markdown content={"| A | B |\\n| --- | --- |\\n| 1 | 2 |"} tableOptions={{ variant: "striped", density: "compact" }} />',
    api: [["variant", "default | striped | outline | flat", "default"]],
  },
};
