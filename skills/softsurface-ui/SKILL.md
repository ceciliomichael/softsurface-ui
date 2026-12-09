---
name: softsurface-ui
description: Build, customize and maintain React TypeScript applications with SoftSurfaceUI source-copy components, design tokens, accessible interactions, Markdown, native diagrams and charts. Use for component selection, installation, implementation, styling, documentation, and safe updates.
---

# SoftSurfaceUI

Inspect the consumer's package.json, softsurface.json, installed components and root stylesheet first. Identify the installed CLI version; the reference may describe source that is not yet published.

## Workflow

1. Read [installation](references/installation.md), [CLI](references/cli.md) and [component index](references/components/index.md).
2. Reuse installed components. Read the relevant component reference and verify the actual copied source and exported types.
3. Add only missing entries using documented CLI IDs. Install dependencies reported by the CLI.
4. Use local imports matching the configured directory. Load shared globals.css once.
5. Compose supported variants and slots. Do not invent props or duplicate controls for appearance. Preserve native semantics and application-owned state.
6. Review diff before updating; never use --overwrite without explicit approval.
7. Verify typecheck, tests, build, keyboard interactions, responsive geometry and both themes. Commit copied source and configuration.

## Read only the relevant references

- [Component API](references/component-api.md): state conventions, native attributes and customization targets.
- [Design guidelines](references/design.md), [theming](references/theming.md), [tokens](references/tokens.md) and [elevation](references/elevation.md): visual hierarchy, CSS Modules, accessible focus and themes.
- [Application patterns](references/patterns.md): dashboards, CRUD, forms and editor workspaces.
- [Markdown](references/markdown.md): rich content, extensions, code and math. Never execute untrusted HTML or JSX. Use CodeEditor for editable source and CodeBlock for static code.
- [Diagrams](references/diagrams.md): native grammar and layout, not full Mermaid. Use source or typed data, not both. DFD Level 0 is context; Level 1 contains major processes and stores; Level 2 decomposes a process. Author actual flows; numbers do not imply connections.
- [Charts](references/charts.md): chart selection, palettes, units, data, viewer and export. Do not invent data or mislead with axes.

All references are bundled in this one skill. The installed source remains authoritative.
