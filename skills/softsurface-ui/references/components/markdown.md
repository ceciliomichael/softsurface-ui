# Markdown

Render CommonMark, GitHub Flavored Markdown and safe rich directives using the actual SoftSurfaceUI components.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add markdown
```

## Local imports and exports

```tsx
import { Markdown } from "./components/ui/components/markdown/Markdown";
```

Adjust paths to your configured directory. Load globals.css once.

### External dependencies

| Package | Version range | Kind |
| --- | --- | --- |
| @shikijs/langs | 4.6.0 | Runtime |
| @shikijs/themes | 4.6.0 | Runtime |
| @types/hast | ^3.0.5 | Development |
| @types/katex | ^0.16.8 | Development |
| katex | ^0.19.1 | Runtime |
| react-markdown | ^10.1.0 | Runtime |
| remark-directive | ^4.0.0 | Runtime |
| remark-gfm | ^4.0.1 | Runtime |
| remark-math | ^6.0.0 | Runtime |
| shiki | ^4.6.0 | Runtime |

## Usage

````tsx
"use client";

import { Markdown } from "./components/ui/components/markdown/Markdown";

export default function Example() {
  return (
    <>
      <Markdown content={"# Project notes\n\nA quiet, reusable content system with **SoftSurfaceUI**.\n\n- [x] Set up the project\n- [ ] Review the documentation\n\n> [!TIP]\n> Try editing this example.\n\n| Component | Status |\n| --- | --- |\n| Markdown | Ready |\n| CodeBlock | Ready |\n\n```tsx filename=App.tsx lineNumbers {2}\nexport function App() {\n  return \u003cButton>Save\u003c/Button>;\n}\n```"} />
    </>
  );
}
````

## Variants and customization

Enable Preserve whitespace to keep source line breaks, exact blank-line spacing and explicit quote nesting. Standard rendering is the default. Reading density sets the line height, while reused controls keep their normal geometry.

```tsx
"use client";

import { Markdown } from "./components/ui/components/markdown/Markdown";

export default function Example() {
  return (
    <>
      <Markdown content={"# Heading\n\nText\nNext line\n\n\n> Hello\n>> Nested hello\n> Hi"} preserveWhitespace size="lg" variant="compact" codeOptions={{ lineNumbers: true }} tableOptions={{ density: "compact", variant: "striped" }} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer document div

### Markdown (MarkdownProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| content | string | required |  |
| size | "sm" \| "md" \| "lg" \| undefined | "md" |  |
| variant | "default" \| "compact" \| undefined | "default" |  |
| preserveWhitespace | boolean \| undefined | false | Preserve editor line breaks and authored blank lines, with explicit quote depths. |
| components | Components \| undefined | optional |  |
| extensions | Partial<Record<MarkdownExtension, boolean>> \| undefined | {} |  |
| codeOptions | Omit<CodeBlockProps, "ref" \| "code" \| "language" \| "filename"> \| undefined | optional |  |
| tableOptions | Pick<TableProps, "variant" \| "density" \| "cellAlign"> \| undefined | optional |  |
| taskListMode | "readonly" \| "interactive" \| undefined | optional |  |
| onTaskChange | ((change: MarkdownTaskChange) => void) \| undefined | optional |  |
| previews | Readonly<Record<string, ReactNode>> \| undefined | optional |  |
| idPrefix | string \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| content | string | required |
| size | sm \| md \| lg | md |
| variant | default \| compact | default |
| preserveWhitespace | boolean | false |
| components | React Markdown component overrides | optional |
| extensions | Partial extension flags | enabled |
| codeOptions | CodeBlock options | optional |
| tableOptions | Table appearance options | optional |
| taskListMode | readonly \| interactive | readonly |
| onTaskChange | ({ line, checked }) => void | optional |
| previews | Record<string, ReactNode> | optional |
| idPrefix | string | unique generated prefix |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
