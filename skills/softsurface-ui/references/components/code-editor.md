# Code Editor

A Monaco-powered source editor with connected multiline selection, shared syntax highlighting, compact navigation and built-in FindReplace.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add code-editor button code-copy
```

## Local imports and exports

```tsx
import { CodeEditor } from "./components/ui/components/code-editor/CodeEditor";
```

Adjust paths to your configured directory. Load globals.css once.

### External dependencies

| Package | Version range | Kind |
| --- | --- | --- |
| @shikijs/langs | 4.6.0 | Runtime |
| @shikijs/monaco | 4.6.0 | Runtime |
| @shikijs/themes | 4.6.0 | Runtime |
| monaco-editor | 0.58.0 | Runtime |
| shiki | ^4.6.0 | Runtime |

## Usage

```tsx
"use client";

import { CodeEditor } from "./components/ui/components/code-editor/CodeEditor";
import { Button } from "./components/ui/components/button/Button";

export default function Example() {
  return (
    <>
      <CodeEditor
        aria-label="Project source"
        filename="project.ts"
        language="typescript"
        defaultValue={"export const project = { name: 'Studio' };\n\n// Select multiple lines"}
        height={310}
        toolbar={({ openSearch, ready }) => (
          <Button size="sm" variant="ghost" disabled={!ready} onClick={() => openSearch()}>
            Find
          </Button>
        )}
      />
    </>
  );
}
```

## Variants and customization

All toolbar actions are supplied by the application, including those in these examples. Use the render callback to receive value, ready, readOnly, disabled, searchOpen, expanded, focus, openSearch, closeSearch and setExpanded. Read-only attempts show SoftSurface-styled feedback near the cursor and preserve screen-reader announcements. Disabled editors and their toolbar actions are inert. Ctrl/Cmd+F opens FindReplace; Ctrl/Cmd+H opens replacement. Ctrl+M toggles Tab focus mode. Monaco is loaded locally on demand; Textarea remains a normal multiline form input.

```tsx
"use client";

import { CodeEditor } from "./components/ui/components/code-editor/CodeEditor";
import { CodeCopy } from "./components/ui/components/markdown/code/CodeBlock";
import { Button } from "./components/ui/components/button/Button";

export default function Example() {
  return (
    <>
      <CodeEditor
        aria-label="Custom editor"
        filename="notes.md"
        defaultValue={"# Workspace\n\nSelect across lines.\nContinue editing."}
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
      <CodeEditor aria-label="Read-only code" defaultValue="Read only" readOnly showToolbar={false} showStatusBar={false} height={120}/>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer editor surface; onEditorMount exposes the editor instance

### CodeEditor (CodeEditorProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| value | string \| undefined | optional |  |
| defaultValue | string \| undefined | "" |  |
| onValueChange | ((value: string) => void) \| undefined | optional |  |
| onEditorMount | ((editor: MonacoEditor.IStandaloneCodeEditor) => void) \| undefined | optional |  |
| language | string \| undefined | optional |  |
| filename | string \| undefined | optional |  |
| lineNumbers | boolean \| undefined | true |  |
| syntaxHighlighting | boolean \| undefined | true |  |
| findReplace | boolean \| undefined | true |  |
| highlightActiveLine | boolean \| undefined | true |  |
| tabSize | number \| undefined | 2 |  |
| wordWrap | boolean \| undefined | false |  |
| showToolbar | boolean \| undefined | true |  |
| showStatusBar | boolean \| undefined | true |  |
| height | string \| number \| undefined | 320 |  |
| fontFamily | string \| undefined | optional |  |
| fontSize | number \| undefined | 13 |  |
| lineHeight | number \| undefined | 20 |  |
| padding | number \| undefined | 6 |  |
| background | string \| undefined | optional |  |
| selectionColor | string \| undefined | optional |  |
| inactiveSelectionColor | string \| undefined | optional |  |
| readOnly | boolean \| undefined | false |  |
| disabled | boolean \| undefined | false |  |
| autoFocus | boolean \| undefined | false |  |
| toolbar | ReactNode \| ((controls: CodeEditorControls) => ReactNode) | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| value / defaultValue | string | empty |
| onValueChange | (value: string) => void | optional |
| language / filename | string | inferred / text |
| height | number \| CSS length | 320 |
| onEditorMount | (editor: IStandaloneCodeEditor) => void | optional |
| readOnly / disabled / autoFocus | boolean | false |
| lineNumbers / syntaxHighlighting / findReplace / highlightActiveLine | boolean | true |
| wordWrap | boolean | false |
| fontFamily | CSS font-family string | --ss-font-code |
| tabSize / fontSize / lineHeight / padding | number | 2 / 13 / 20 / 6 |
| showToolbar / showStatusBar | boolean | true |
| background / selectionColor / inactiveSelectionColor | CSS color | theme default |
| toolbar | ReactNode \| (controls: CodeEditorControls) => ReactNode | optional; no preset actions |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
