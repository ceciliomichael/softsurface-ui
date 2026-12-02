---
name: ARCHITECTURE
description: Record useful, durable knowledge about the system's structure, major components, responsibilities, and important dependencies or data flows. Keep the current implementation distinct from confirmed decisions or intended direction. Update this document whenever there is useful information to preserve, whether or not implementation work has occurred.
---

# Soft Surface UI

## Current structure

A pnpm monorepo in `D:\templates\softsurface` containing a framework-independent React 19/TypeScript UI package and two consumers.

```text
apps/
  docs/          Next.js App Router documentation and interactive previews
  playground/    Independent React + Vite integration example
packages/
  ui/
    src/
      components/  Component-specific TSX and CSS Modules
      styles/      Shared namespaced CSS tokens
      utilities/   Small shared helpers
      index.ts     Public component exports
    tests/        Component interaction tests
    vite.config.ts
    package.json
docs/            Design overview and roadmap
```

## Package boundaries and build

- `@softsurface/ui` (0.1.0) exports 37 components: Button, IconButton, Input, Textarea, Dropdown, Card, Badge, Switch, Dialog, Tooltip, Table, Checkbox, RadioGroup, Slider, NumberInput, FormField, Tabs, Breadcrumb, Pagination, Avatar, Accordion, Progress, Skeleton, EmptyState, Alert, Toast, Spinner, Popover, Drawer, AlertDialog, ButtonGroup, DropdownMenu, Separator, Select, Questionnaire, Toggle and ToggleGroup. No Next.js-specific routing or APIs belong in the package.
- Vite produces ESM JavaScript and a bundled `styles.css`; TypeScript emits declarations. React and React DOM are peer dependencies. The bundler restores the public entry's `"use client"` directive for Next.js compatibility. Source files are also included in the package.
- Both apps depend on `@softsurface/ui` through pnpm workspaces and consume the built package. Rebuild the package after source changes so consumers see the latest output. Import `@softsurface/ui/styles.css` once at the application entry point. Theme tokens use `data-theme="dark"` on the root element; light is the default.
- The docs app adapts the user's `D:\templates\template` Next.js 16.4.6 / React 19.3.0 template: App Router, Cache Components, partial prefetching, React Compiler, Geist typography and Biome. The original template remains untouched. The docs use hash navigation and client-side preview state; new previews and API metadata are organized by category in `apps/docs/src/components/examples/`. they are not separate server-rendered routes for each component.
- The playground uses Vite and ordinary React without Next.js. The development ports are 3100 (docs) and 3101 (playground).

## Workflow and verification

Run `pnpm install`, `pnpm --filter @softsurface/ui build`, then `pnpm dev` or `pnpm playground` from the workspace root. Full verification uses `pnpm build`, `pnpm typecheck`, `pnpm test` and package inspection using `npm pack --dry-run` from `packages/ui`. Vitest/jsdom and Testing Library cover input labeling/ref behavior, checkbox and radio selection, numeric/range controls, accordion disclosure, tabs and action-menu keyboard navigation, pagination, popover dismissal, toast dismissal, avatar fallback and the original controls. The Switch uses a native button with role="switch", aria-checked, controlled state and a visible associated label; its CSS Modules reproduce the supplied reference geometry. Drawer and AlertDialog reuse the native Dialog implementation, including its aligned actions footer. Ordinary Dialog and Drawer dismiss on backdrop clicks by default; Drawer hides the close icon, busy overlays block dismissal, and AlertDialog explicitly disables backdrop dismissal. Tabs replaces the removed SegmentedControl API. Accordion uses accessible buttons and inert collapsed content with grid-based transitions.

The docs and playground have previously passed production builds and TypeScript checks; package dry-run succeeded. Visual browser testing, broader accessibility coverage and installation into a separate external project remain outstanding. Do not infer verification from documentation alone.

## Distribution and future direction

The package is configured for local tarball installation and eventual npm distribution; it has not been published. Confirm ownership/availability of the npm scope and chosen license before publishing. Do not publish without explicit authorization. Additional components, source-copy distribution and advanced overlay positioning are roadmap items, not existing features.

Select uses the native select element rather than duplicating the custom Dropdown. Questionnaire is controlled by an answer record and composes existing choice controls. Toggle wraps Button/IconButton with pressed semantics; ToggleGroup manages single or multiple selection through controlled props. Popover supports controlled or internal visibility and requested placement/alignment, without automatic collision handling.
