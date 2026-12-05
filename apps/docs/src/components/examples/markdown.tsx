"use client";
import {
  Markdown,
  CodeBlock,
  MarkdownImage,
  MermaidDiagram,
  FileTree,
  MarkdownDetails,
  ComponentPreview,
  KeyboardShortcut,
  PropertyTable,
  MarkdownVideo,
  MarkdownAudio,
  FileAttachment,
  LinkPreview,
  Figure,
  FigureCaption,
  Button,
} from "../../../../../packages/ui/src";
import type { ComponentExample } from "./types";
import { MarkdownPlayground, markdownPresets } from "./MarkdownPlayground";

const source = (content: string) =>
  "<Markdown content={" +
  JSON.stringify(content).replaceAll("<", "\\u003c") +
  "} />";
const example = (
  id: string,
  name: string,
  description: string,
  code: string,
  Preview: ComponentExample["Preview"],
  api: string[][] = [],
): ComponentExample => ({
  id,
  name,
  group: "Markdown",
  description,
  code,
  Preview,
  api,
});
const typography = [
  "# Heading 1",
  "## Heading 2",
  "### Heading 3",
  "#### Heading 4",
  "##### Heading 5",
  "###### Heading 6",
  "",
  "A paragraph with **strong**, *emphasis*, ***both***, ~~deleted~~, `inline code`, and [a link](https://example.com).",
  "",
  ':highlight[Highlight] :underline[Underline] H:sub[2]O x:sup[2] :abbr[UI]{title="User interface"} :kbd[Ctrl+K]',
  "",
  "---",
].join("\n");
const lists = [
  "1. First",
  "2. Second",
  "   - Nested item",
  "",
  "- [x] Complete",
  "- [ ] Pending",
  "",
  ":::definitions",
  "::term[Surface]",
  "::description[A visual container.]",
  ":::",
  "",
  "Read the note.[^1]",
  "",
  "[^1]: Supporting information.",
].join("\n");
const table =
  "| Component | Category | Count |\n| :--- | :---: | ---: |\n| **Button** | Actions | 6 |\n| `Input` | Forms | 3 |";
const callouts = Object.entries({
  NOTE: "Useful context.",
  TIP: "Reuse an existing component.",
  IMPORTANT: "Keep APIs consistent.",
  WARNING: "Review changes before updating.",
  CAUTION: "This action can remove data.",
})
  .map(([kind, text]) => "> [!" + kind + "]\n> " + text)
  .join("\n\n");
const snippet = [
  "<!DOCTYPE html>",
  '<html lang="en">',
  "<head>",
  '  <meta charset="UTF-8">',
  '  <meta name="viewport" content="width=device-width, initial-scale=1.0">',
  "  <title>Hello, World!</title>",
  "</head>",
  "<body>",
  "  <h1>Hello, world!</h1>",
  "</body>",
  "</html>",
].join("\n");
const diagram =
  "flowchart TD\n  A[Markdown] --> B[Parser]\n  B --> C[SoftSurfaceUI]";
const tabs =
  "::::tabs[Installation]\n:::tab[pnpm]\n```bash\npnpm add example\n```\n:::\n:::tab[npm]\n```bash\nnpm install example\n```\n:::\n::::";
const steps =
  "::::steps\n:::step[Install]\nCopy the source components.\n:::\n:::step[Render]\nDisplay Markdown using shared styles.\n:::\n::::";
const properties = [
  {
    name: "content",
    type: "string",
    required: true,
    description: "Markdown source",
  },
  {
    name: "variant",
    type: "default | compact",
    defaultValue: "default",
    description: "Reading density",
  },
];
const tree = "src/\n├── components/\n│   └── Markdown.tsx\n└── App.tsx";
const sampleImage = "/markdown-preview.svg";
export const markdownExamples: ComponentExample[] = [
  example(
    "markdown",
    "Markdown",
    "Render CommonMark, GitHub Flavored Markdown and safe rich directives using the actual SoftSurfaceUI components.",
    source(markdownPresets.overview),
    () => (
      <div style={{ width: "100%", minWidth: 0 }}>
        <Markdown
          content={markdownPresets.overview}
          idPrefix="markdown-overview"
        />
      </div>
    ),
    [
      ["content", "string", "required"],
      ["size", "sm | md | lg", "md"],
      ["variant", "default | compact", "default"],
      ["components", "React Markdown component overrides", "optional"],
      ["extensions", "Partial extension flags", "enabled"],
      ["codeOptions", "CodeBlock options", "optional"],
      ["tableOptions", "Table appearance options", "optional"],
      ["taskListMode", "readonly | interactive", "readonly"],
      ["onTaskChange", "({ line, checked }) => void", "optional"],
      ["previews", "Record<string, ReactNode>", "optional"],
      ["idPrefix", "string", "unique generated prefix"],
    ],
  ),
  example(
    "markdown-heading",
    "Markdown Heading",
    "All six heading levels, inline text, anchors, links, code and semantic formatting.",
    source(typography),
    () => (
      <div style={{ width: "100%" }}>
        <Markdown content={typography} idPrefix="markdown-typography" />
      </div>
    ),
    [
      ["level", "1 | 2 | 3 | 4 | 5 | 6", "2"],
      ["anchor", "boolean", "true"],
    ],
  ),
  example(
    "markdown-list",
    "Markdown List",
    "Ordered, unordered, nested and task lists, definitions and linked footnotes.",
    source(lists),
    () => (
      <div style={{ width: "100%" }}>
        <Markdown content={lists} idPrefix="markdown-lists" />
      </div>
    ),
    [
      ["ordered", "boolean", "false"],
      ["start", "number", "optional"],
    ],
  ),
  example(
    "code-block",
    "Code Block",
    "Compact syntax-highlighted code with automatic language and file icons, line numbers, wrapping, copying and diff indicators.",
    '<CodeBlock language="html" code={' +
      JSON.stringify(snippet).replaceAll("<", "\\u003c") +
      "} lineNumbers />",
    () => (
      <div style={{ width: "100%", minWidth: 0 }}>
        <CodeBlock language="html" code={snippet} lineNumbers />
      </div>
    ),
    [
      ["code", "string", "required"],
      ["language", "string", "inferred from filename or text"],
      ["filename", "string", "optional; determines file icon"],
      ["lineNumbers", "boolean", "false"],
      ["highlightLines", "number[]", "[]"],
      ["diff / wrap", "boolean", "false"],
      ["showHeader / copy / highlight", "boolean", "true"],
    ],
  ),
  example(
    "markdown-table",
    "Markdown Table",
    "Render GFM tables with native structure, per-column alignment and shared Table variants.",
    source(table),
    () => (
      <div style={{ width: "100%" }}>
        <Markdown content={table} />
      </div>
    ),
    [
      ["variant", "Table variant", "default"],
      ["density", "default | compact", "compact"],
    ],
  ),
  example(
    "markdown-callout",
    "Markdown Callout",
    "Static GitHub-style alerts and ordinary blockquotes using the shared Alert component.",
    source("> A normal quotation.\n\n" + callouts),
    () => (
      <div style={{ width: "100%" }}>
        <Markdown content={"> A normal quotation.\n\n" + callouts} />
      </div>
    ),
    [
      ["type", "note | tip | important | warning | caution", "note"],
      ["title", "string", "type name"],
      ["variant", "soft | outline | solid", "soft"],
    ],
  ),
  example(
    "markdown-image",
    "Markdown Image",
    "Responsive images, figures and image previews. Remote media uses validated URLs.",
    '<MarkdownImage src="/markdown-preview.svg" alt="SoftSurfaceUI preview" preview />',
    () => (
      <div style={{ width: "100%" }}>
        <Figure>
          <MarkdownImage
            src={sampleImage}
            alt="SoftSurfaceUI preview"
            preview
          />
          <FigureCaption>
            Responsive image with expandable preview.
          </FigureCaption>
        </Figure>
      </div>
    ),
    [
      ["src / alt", "string", "required / empty"],
      ["preview", "boolean", "false"],
    ],
  ),
  example(
    "file-attachment",
    "File Attachment",
    "Download links and caller-supplied rich link metadata using shared cards.",
    '<FileAttachment href="/markdown-preview.svg" filename="Preview.svg" description="SVG image" />\n<LinkPreview href="https://example.com" title="Example documentation" description="A caller-supplied description." />',
    () => (
      <div className="example-stack" style={{ width: "100%" }}>
        <FileAttachment
          href={sampleImage}
          filename="Preview.svg"
          description="SVG image"
        />
        <LinkPreview
          href="https://example.com"
          title="Example documentation"
          description="A caller-supplied description."
        />
      </div>
    ),
    [
      ["href", "string", "required"],
      ["filename", "string", "required"],
      ["description", "string", "optional"],
    ],
  ),
  example(
    "markdown-video",
    "Markdown Video",
    "Native video and audio controls with safe source URLs and responsive layout.",
    '<MarkdownVideo src="/markdown-demo.webm" aria-label="Demo video" />\n<MarkdownAudio src="/markdown-demo.wav" aria-label="Demo audio" />',
    () => (
      <div className="example-stack" style={{ width: "100%" }}>
        <MarkdownVideo
          src="/markdown-demo.webm"
          poster={sampleImage}
          aria-label="Demo video"
        />
        <MarkdownAudio src="/markdown-demo.wav" aria-label="Demo audio" />
      </div>
    ),
    [
      ["src", "string", "required"],
      ["poster", "string", "optional"],
    ],
  ),
  example(
    "markdown-math",
    "Markdown Math",
    "Inline and display equations rendered lazily with KaTeX. Invalid input remains readable.",
    source(
      "Inline: $a^2+b^2=c^2$.\n\n$$\n\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\n$$",
    ),
    () => (
      <div style={{ width: "100%" }}>
        <Markdown
          content={
            "Inline: $a^2+b^2=c^2$.\n\n$$\n\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\n$$"
          }
        />
      </div>
    ),
    [
      ["expression", "string", "required"],
      ["display", "boolean", "false"],
    ],
  ),
  example(
    "mermaid-diagram",
    "Mermaid Diagram",
    "Theme-aware Mermaid diagrams with source and expanded preview actions.",
    "<MermaidDiagram source={" + JSON.stringify(diagram) + "} />",
    () => (
      <div style={{ width: "100%" }}>
        <MermaidDiagram source={diagram} />
      </div>
    ),
    [
      ["source", "string", "required"],
      ["title", "string", "Diagram"],
      ["showSource", "boolean", "true"],
    ],
  ),
  example(
    "markdown-tabs",
    "Markdown Tabs",
    "Tabbed rich content using the existing Tabs component.",
    source(tabs),
    () => (
      <div style={{ width: "100%" }}>
        <Markdown content={tabs} />
      </div>
    ),
    [
      ["items", "TabItem[]", "required"],
      ["variant", "default | line | ghost", "line"],
    ],
  ),
  example(
    "markdown-steps",
    "Markdown Steps",
    "Numbered steps and timelines for instructions and history.",
    source(steps),
    () => (
      <div style={{ width: "100%" }}>
        <Markdown content={steps} />
      </div>
    ),
    [["items", "MarkdownStep[]", "required"]],
  ),
  example(
    "file-tree",
    "File Tree",
    "Readable file trees with preserved whitespace and horizontal scrolling.",
    "<FileTree tree={" + JSON.stringify(tree) + "} />",
    () => (
      <div style={{ width: "100%" }}>
        <FileTree tree={tree} />
      </div>
    ),
    [["tree", "string", "required"]],
  ),
  example(
    "markdown-details",
    "Markdown Details",
    "Collapsible content using the shared Accordion.",
    source(
      ":::details[Advanced settings]\nReview the configuration here.\n:::",
    ),
    () => (
      <div style={{ width: "100%" }}>
        <MarkdownDetails title="Advanced settings">
          Review the configuration here.
        </MarkdownDetails>
      </div>
    ),
    [
      ["title", "string", "required"],
      ["defaultOpen", "boolean", "false"],
    ],
  ),
  example(
    "markdown-card",
    "Markdown Card",
    "Cards, card groups and inline badges built on the existing surfaces.",
    source(
      "::::cards\n:::card[Components]\nReusable controls.\n:::\n:::card[Documentation]\nLive examples.\n:::\n::::\n\n:badge[Stable]{tone=success}",
    ),
    () => (
      <div style={{ width: "100%" }}>
        <Markdown
          content={
            "::::cards\n:::card[Components]\nReusable controls.\n:::\n:::card[Documentation]\nLive examples.\n:::\n::::\n\n:badge[Stable]{tone=success}"
          }
        />
      </div>
    ),
    [["variant", "Card variant", "default"]],
  ),
  example(
    "keyboard-shortcut",
    "Keyboard Shortcut",
    "Semantic keyboard shortcut keys with neutral recessed styling.",
    '<KeyboardShortcut keys={["Ctrl", "K"]} />',
    () => <KeyboardShortcut keys={["Ctrl", "K"]} />,
    [["keys", "string[]", "required"]],
  ),
  example(
    "component-preview",
    "Component Preview",
    "Trusted React component examples alongside their original source. No Markdown code is executed.",
    '<ComponentPreview preview={<Button>Save</Button>} code={"\\u003cButton>Save\\u003c/Button>"} />',
    () => (
      <div style={{ width: "100%" }}>
        <ComponentPreview
          preview={<Button>Save</Button>}
          code="<Button>Save</Button>"
        />
      </div>
    ),
    [
      ["preview", "ReactNode", "required"],
      ["code", "string", "optional"],
      ["language", "string", "tsx"],
    ],
  ),
  example(
    "property-table",
    "Property Table",
    "API and property references using Table, Badge and InlineCode.",
    "<PropertyTable properties={" + JSON.stringify(properties) + "} />",
    () => (
      <div style={{ width: "100%" }}>
        <PropertyTable properties={properties} />
      </div>
    ),
    [["properties", "MarkdownProperty[]", "required"]],
  ),
  example(
    "table-of-contents",
    "Table Of Contents",
    "Generated document navigation with unique section and footnote IDs.",
    source("# Introduction\n\n::toc\n\n## Installation\n\n## Usage"),
    () => (
      <div style={{ width: "100%" }}>
        <Markdown
          content={"# Introduction\n\n::toc\n\n## Installation\n\n## Usage"}
          idPrefix="markdown-toc"
        />
      </div>
    ),
    [["headings", "MarkdownHeading[]", "required"]],
  ),
  example(
    "markdown-playground",
    "Markdown Playground",
    "Edit Markdown, choose example presets and preview the real library with typography and feature controls.",
    source(markdownPresets.overview),
    MarkdownPlayground,
  ),
];

// Registry entry paths for reusable Markdown exports, including those grouped
// together on a single documentation page.
const groups: Record<string, string[]> = {
  Markdown: ["Markdown"],
  "typography/MarkdownTypography": [
    "MarkdownHeading",
    "HeadingAnchor",
    "MarkdownParagraph",
    "InlineCode",
    "MarkdownLink",
    "MarkdownRule",
    "MarkdownInline",
  ],
  "lists/MarkdownLists": [
    "MarkdownList",
    "MarkdownListItem",
    "MarkdownTaskListItem",
    "DefinitionList",
    "DefinitionTerm",
    "DefinitionDescription",
    "Footnote",
    "FootnoteReference",
  ],
  "code/CodeBlock": [
    "CodeCopy",
    "CodeHeader",
    "CodeLine",
    "CodeBlock",
    "CodePreview",
  ],
  "tables/MarkdownTable": [
    "MarkdownTable",
    "MarkdownTableHead",
    "MarkdownTableBody",
    "MarkdownTableRow",
    "MarkdownTableHeader",
    "MarkdownTableCell",
  ],
  "callouts/MarkdownCallout": ["MarkdownCallout", "MarkdownBlockquote"],
  "media/MarkdownMedia": [
    "MarkdownImage",
    "ImagePreview",
    "Figure",
    "FigureCaption",
    "MarkdownVideo",
    "MarkdownAudio",
    "FileAttachment",
    "LinkPreview",
  ],
  "math/MarkdownMath": ["MarkdownMath", "InlineMath", "MathBlock"],
  "diagrams/MermaidDiagram": [
    "MermaidDiagram",
    "DiagramPreview",
    "DiagramSource",
  ],
  "extensions/MarkdownNavigation": [
    "MarkdownTabs",
    "MarkdownAccordion",
    "MarkdownDetails",
    "TableOfContents",
  ],
  "extensions/MarkdownStructure": [
    "MarkdownSteps",
    "Timeline",
    "FileTree",
    "MarkdownCard",
    "CardGroup",
    "MarkdownBadge",
    "KeyboardShortcut",
  ],
  "extensions/MarkdownPreview": [
    "ComponentPreview",
    "PropertyTable",
    "APIReference",
  ],
};
export const markdownSourcePaths = Object.fromEntries(
  Object.entries(groups).flatMap(([file, symbols]) =>
    symbols.map((symbol) => [symbol, "markdown/" + file]),
  ),
);
