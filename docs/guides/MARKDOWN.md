# Markdown syntax

Render formatted documents, code, math and native diagrams from a string with the [Markdown component](/docs/components/markdown).

## Quick start

```bash
npx softsurface-ui add markdown
```

```tsx
<Markdown content="# Project notes" />
```

Use `preserveWhitespace` for a live editor where ordinary line endings and blank lines should remain visible. Try the [Markdown playground](/playground/markdown).

## Standard formatting

| Syntax | Result |
| --- | --- |
| `# Heading` | Heading |
| `**bold**` | Bold text |
| `*italic*` | Italic text |
| `- [ ] Task` | Task checkbox |
| `[Link](https://example.com)` | Link |

CommonMark and GFM tables, nested lists, blockquotes, footnotes and strikethrough are supported.

## Code and math

Use fenced code blocks with a language name for syntax highlighting. The Markdown component also supports math and native diagram fences. For editable code use [CodeEditor](/docs/components/code-editor); for read-only code use [CodeBlock](/docs/components/code-block).

## Rich content

Built-in extensions support callouts, directives, definitions, diagrams and math. Disable individual extensions through the `extensions` property. Interactive tasks require caller-managed source updates via `onTaskChange`.

For complete syntax, directive options, security rules and reusable exports, read the [full Markdown reference](/docs/reference/markdown.md). Use trusted React overrides only; raw HTML and unsafe URLs are blocked.
