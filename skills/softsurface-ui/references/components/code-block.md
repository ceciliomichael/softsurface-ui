# Code Block

Compact syntax-highlighted code with automatic language and file icons, line numbers, wrapping, copying and diff indicators.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add code-block
```

## Local imports and exports

```tsx
import { CodeBlock } from "./components/ui/components/markdown/code/CodeBlock";
```

Adjust paths to your configured directory. Load globals.css once.

### External dependencies

| Package | Version range | Kind |
| --- | --- | --- |
| @shikijs/langs | 4.6.0 | Runtime |
| @shikijs/themes | 4.6.0 | Runtime |
| shiki | ^4.6.0 | Runtime |

## Usage

```tsx
"use client";

import { CodeBlock } from "./components/ui/components/markdown/code/CodeBlock";

export default function Example() {
  return (
    <>
      <CodeBlock language="html" code={"\u003c!DOCTYPE html>\n\u003chtml lang=\"en\">\n\u003chead>\n  \u003cmeta charset=\"UTF-8\">\n  \u003cmeta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  \u003ctitle>Hello, World!\u003c/title>\n\u003c/head>\n\u003cbody>\n  \u003ch1>Hello, world!\u003c/h1>\n\u003c/body>\n\u003c/html>"} lineNumbers />
    </>
  );
}
```

## Variants and customization

Language aliases and filenames automatically resolve the appropriate icon. Explicit language metadata takes precedence for syntax highlighting.

```tsx
"use client";

import { CodeBlock } from "./components/ui/components/markdown/code/CodeBlock";

export default function Example() {
  return (
    <>
      <CodeBlock filename="App.tsx" code={"export function App() {\n  return \u003cButton>Save\u003c/Button>;\n}"} lineNumbers />
      <CodeBlock language="js" code="const ready = true;" />
      <CodeBlock language="python" code={'print("Hello, world!")'} />
      <CodeBlock code={"+ added\n- removed"} language="diff" lineNumbers highlightLines={[2]} />
      <CodeBlock code="Wrapped plain text" wrap showHeader={false} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer code surface

### CodeBlock (CodeBlockProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| code | string | required |  |
| language | string \| undefined | "text" |  |
| filename | string \| undefined | optional |  |
| lineNumbers | boolean \| undefined | false |  |
| highlightLines | readonly number[] \| undefined | [] |  |
| diff | boolean \| undefined | false |  |
| wrap | boolean \| undefined | false |  |
| showHeader | boolean \| undefined | true |  |
| copy | boolean \| undefined | true |  |
| highlight | boolean \| undefined | true |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| code | string | required |
| language | string | inferred from filename or text |
| filename | string | optional; determines file icon |
| lineNumbers | boolean | false |
| highlightLines | number[] | [] |
| diff / wrap | boolean | false |
| showHeader / copy / highlight | boolean | true |
| wrap | boolean | false |
| diff | boolean | false |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
