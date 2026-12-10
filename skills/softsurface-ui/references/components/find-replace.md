# Find Replace

A compact editor-independent search and replacement panel with live match navigation and customizable search options.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add find-replace button textarea
```

## Local imports and exports

```tsx
import { FindReplace } from "./components/ui/components/find-replace/FindReplace";
```

Adjust paths to your configured directory. Load globals.css once.

Examples optionally use react-icons; install it or substitute your own SVGs.

## Usage

```tsx
"use client";

import { useRef, useState } from "react";
import { Button } from "./components/ui/components/button/Button";
import { Textarea } from "./components/ui/components/input/Input";
import { FindReplace } from "./components/ui/components/find-replace/FindReplace";

export default function Example() {
  const [text, setText] = useState("Create a project.\nOpen the project settings.");
  const [open, setOpen] = useState(false);
  const [replaceOpen, setReplaceOpen] = useState(false);
  const editor = useRef<HTMLTextAreaElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  function showSearch(replace: boolean) {
    setOpen(true);
    setReplaceOpen(replace);
    requestAnimationFrame(() => {
      const input = panel.current?.querySelector<HTMLInputElement>('input[aria-label="Find"]');
      input?.focus();
      input?.select();
    });
  }
  function closeSearch() {
    setOpen(false);
    editor.current?.focus();
  }
  return (
    <>
      <Button onClick={() => showSearch(false)}>Find (Ctrl + F)</Button>
      <div
        style={{ position: "relative", minWidth: 0 }}
        onKeyDown={event => {
          if ((event.ctrlKey || event.metaKey) && !event.altKey &&
              ["f", "h"].includes(event.key.toLowerCase())) {
            event.preventDefault();
            showSearch(event.key.toLowerCase() === "h");
          }
        }}
      >
        <Textarea ref={editor} value={text} onValueChange={setText} rows={12} />
        {open && (
          <div ref={panel} role="dialog" aria-label="Find and replace" aria-modal={false}
            style={{ position: "absolute", top: 8, right: 8, width: "calc(100% - 16px)", maxWidth: 520, zIndex: "var(--ss-z-floating)" }}>
            <FindReplace
              text={text}
              onTextChange={setText}
              variant="floating"
              replaceOpen={replaceOpen}
              onReplaceOpenChange={setReplaceOpen}
              onMatchChange={match => {
                if (match) editor.current?.setSelectionRange(match.start, match.end);
              }}
              onClose={closeSearch}
            />
          </div>
        )}
      </div>
    </>
  );
}
```

## Variants and customization

Open search with Ctrl/Cmd+F, or replacement with Ctrl/Cmd+H inside the editor. The non-modal overlay leaves editor dimensions and editing unchanged. Enter and Shift+Enter navigate from Find; Enter replaces from Replace. Escape closes and returns focus to the editor. Use onMatchChange to select or reveal ranges; useFindReplace provides the same behavior without the panel. Floating is a surface variant; position it within a relative editor container. Regex uses JavaScript syntax and runs synchronously on local text.

```tsx
"use client";

import { useRef, useState } from "react";
import { Button } from "./components/ui/components/button/Button";
import { Textarea } from "./components/ui/components/input/Input";
import { FindReplace } from "./components/ui/components/find-replace/FindReplace";
import { LuArrowUp, LuArrowDown } from "react-icons/lu";

export default function Example() {
  const [text, setText] = useState("Create a project.\nOpen the project settings.");
  const [open, setOpen] = useState(false);
  const [replaceOpen, setReplaceOpen] = useState(false);
  const editor = useRef<HTMLTextAreaElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  function showSearch(replace: boolean) {
    setOpen(true);
    setReplaceOpen(replace);
    requestAnimationFrame(() => {
      const input = panel.current?.querySelector<HTMLInputElement>('input[aria-label="Find"]');
      input?.focus();
      input?.select();
    });
  }
  function closeSearch() {
    setOpen(false);
    editor.current?.focus();
  }
  return (
    <>
      <Button onClick={() => showSearch(true)}>Find and replace (Ctrl + H)</Button>
      <div style={{ position: "relative", minWidth: 0 }}>
        <Textarea ref={editor} value={text} onValueChange={setText} rows={12} />
        {open && (
          <div ref={panel} role="dialog" aria-label="Find and replace" aria-modal={false}
            style={{ position: "absolute", top: 8, right: 8, width: "calc(100% - 16px)", maxWidth: 520, zIndex: "var(--ss-z-floating)" }}>
            <FindReplace
        text={text}
        onTextChange={setText}
        variant="floating"
        size="sm"
        inputVariant="outline"
        background="secondary"
        allowReplace
        replaceOpen={replaceOpen}
        onReplaceOpenChange={setReplaceOpen}
        defaultQuery="project"
        defaultReplacement="workspace"
        defaultOptions={{ wholeWord: true }}
        enabledOptions={["matchCase", "wholeWord", "regex", "preserveCase"]}
        icons={{ previous: <LuArrowUp />, next: <LuArrowDown /> }}
        onClose={closeSearch}
            />
          </div>
        )}
      </div>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer Card search group

### FindReplace (FindReplaceProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| label | string \| undefined | "Find and replace" |  |
| variant | "inline" \| "floating" \| undefined | "inline" |  |
| size | ControlSize \| undefined | "sm" |  |
| inputVariant | FieldVariant \| undefined | "default" |  |
| background | string \| undefined | optional |  |
| allowReplace | boolean \| undefined | true |  |
| replaceOpen | boolean \| undefined | optional |  |
| defaultReplaceOpen | boolean \| undefined | false |  |
| onReplaceOpenChange | ((open: boolean) => void) \| undefined | optional |  |
| onClose | (() => void) \| undefined | optional |  |
| autoFocus | boolean \| undefined | false |  |
| findPlaceholder | string \| undefined | "Find" |  |
| replacePlaceholder | string \| undefined | "Replace" |  |
| icons | Partial<Record<FindReplaceIcon, ReactNode>> \| undefined | optional |  |
| text | string \| undefined | optional |  |
| defaultText | string \| undefined | optional |  |
| onTextChange | ((text: string) => void) \| undefined | optional |  |
| query | string \| undefined | optional |  |
| defaultQuery | string \| undefined | optional |  |
| onQueryChange | ((query: string) => void) \| undefined | optional |  |
| replacement | string \| undefined | optional |  |
| defaultReplacement | string \| undefined | optional |  |
| onReplacementChange | ((replacement: string) => void) \| undefined | optional |  |
| options | FindOptions \| undefined | optional |  |
| defaultOptions | Partial<FindOptions> \| undefined | optional |  |
| onOptionsChange | ((options: FindOptions) => void) \| undefined | optional |  |
| onMatchChange | ((match: TextMatch \| null, index: number) => void) \| undefined | optional |  |
| enabledOptions | readonly (keyof FindOptions)[] \| undefined | optional |  |
| disabled | boolean \| undefined | false |  |
| readOnly | boolean \| undefined | false |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| text / defaultText | string | empty |
| onTextChange | (text: string) => void | optional |
| query / defaultQuery | string | empty |
| onQueryChange | (query: string) => void | optional |
| replacement / defaultReplacement | string | empty |
| onReplacementChange | (replacement: string) => void | optional |
| onMatchChange | (match: TextMatch \| null, index: number) => void | optional |
| options / defaultOptions | FindOptions / Partial<FindOptions> | all false |
| onOptionsChange | (options: FindOptions) => void | optional |
| variant | inline \| floating | inline |
| size | sm \| md \| lg | sm |
| inputVariant | default \| outline \| ghost | default |
| background | Card surface preset or CSS color | secondary (floating); variant default (inline) |
| allowReplace | boolean | true |
| replaceOpen / defaultReplaceOpen | boolean | false |
| onReplaceOpenChange | (open: boolean) => void | optional |
| enabledOptions | readonly (keyof FindOptions)[] | all |
| icons | Partial<Record<FindReplaceIcon, ReactNode>> | built-in |
| readOnly / disabled / autoFocus | boolean | false |
| onClose | () => void | optional |
| label / findPlaceholder / replacePlaceholder | string | Find and replace / Find / Replace |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
