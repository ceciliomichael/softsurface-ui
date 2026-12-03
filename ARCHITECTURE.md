---
name: ARCHITECTURE
description: Record useful, durable knowledge about the system's structure, major components, responsibilities, and important dependencies or data flows. Keep the current implementation distinct from confirmed decisions or intended direction.
---

# SoftSurfaceUI

## Current structure

A pnpm monorepo containing framework-independent React 19 and TypeScript component source, an installation CLI, and two consumer applications.

```text
apps/
  docs/          Next.js documentation and interactive previews
  playground/    Independent React + Vite workspace demonstration
packages/
  ui/            Private @softsurface/source workspace
    src/
      components/  Component TSX and CSS Modules
      styles/      Shared baseline, tokens, typography and floating CSS Modules
      utilities/   Shared state/ref/form helpers, icons and overlay layer utilities
      index.ts     Internal component barrel
    tests/        Component interactions, shared API and type-contract tests
  cli/
    bin/          npm CLI entry point
    lib/          Project installation and registry resolution
    scripts/      Registry generation from canonical source
    tests/        Registry dependency and CLI installation tests
    registry.json Generated, ignored in Git, included in npm tarball
docs/
  llms.txt       Consumer integration guide for AI coding agents
  assets/        Actual light/dark playground screenshots
```

## Source distribution

- CLI initialization inspects recognized React entry points for static relative global CSS imports, including custom Vite HTML entry scripts. It prepends an import of the installed shared stylesheet to a single detected application CSS file, preserves existing rules, and records `globalCss` in `softsurface.json`. Existing relative direct and transitive imports are recognized. Ambiguous or unsupported setups use `init --css <path>` or a manual entry-point import; the CLI does not rewrite application entry-point source.

- The private source workspace exports 37 component names across 35 source folders. IconButton shares Button's source; Textarea shares Input's source. Applications inside the monorepo import this source directly and include the shared CSS declaration file in their TypeScript configuration.
- The public CLI package and executable are named `softsurface-ui` (0.1.0 in the current manifest). Its generated registry includes TSX, CSS Modules, utilities, tokens and CSS type declarations. Registry generation runs before packaging through the prepare script. The package name is independent of the private source workspace and the existing `softsurface.json` consumer configuration.
- The CLI copies selected files and recursively resolves local imports. Default installation is under `src/components/ui`, retaining the canonical component and utility directory structure. The CLI tracks installed names and file hashes in `softsurface.json`; updates reject customized files unless explicitly overridden.
- Consumers import the copied globals.css once (which imports tokens.css); existing globals.css is preserved unless explicitly overwritten. Consumers and use local component imports. No compiled UI package, required icon library, remote registry server or Tailwind dependency is part of this distribution model.
- A public npm release requires checking ownership/name availability, selecting a license and verifying a packaged CLI in an independent project. Do not publish without explicit authorization. CLI integration tests verify dependency closure, complete source copying and customized-file protection.

## Applications

- The docs app uses Next.js 16.4.6, React 19.3.0, App Router, Cache Components, partial prefetching, React Compiler and Biome. Hash navigation, search, font selection, examples and API metadata live in `apps/docs/src/components/`. Previews use the actual source components and default to the same font stack as installed components. Installation documentation refers to the source-copy CLI.
- The Vite playground is a SoftSurfaceUI-branded workspace demonstration. App.tsx owns navigation, theme, shared project records and notifications. Projects.tsx handles search, filters, paging, table/grid views, pinning, creation, editing and deletion. Team.tsx displays searchable sample team records. Settings.tsx demonstrates form controls, preference tabs, questionnaires and disclosure. data.ts supplies typed fixture records. All data is local React state; there is no backend.
- Theme tokens use `data-theme="dark"` on the root element; light is the default. Both applications consume shared styles with CSS Modules. Development ports are 3100 (docs) and 3101 (playground).

## Component behavior

Vitest/jsdom and Testing Library cover input labeling/ref behavior, choice controls, numeric/range controls, accordion disclosure, tabs and menus, pagination, popover and toast dismissal, avatar fallback and original controls. The Switch is a native button with role="switch", aria-checked and a visible associated label. Drawer and AlertDialog reuse native Dialog, including its aligned actions footer. Ordinary dialogs and drawers dismiss on backdrop clicks by default; drawer hides the close icon, busy overlays block dismissal, and alert dialogs disable backdrop dismissal. Tabs replaces SegmentedControl. Accordion uses accessible buttons and inert collapsed content with grid-based transitions.

Select uses the native select element. Questionnaire composes existing choice controls with a controlled or uncontrolled answer record. Toggle wraps Button/IconButton with pressed semantics; ToggleGroup supports single or multiple selection. Dropdown, DropdownMenu, Popover and Tooltip share useFloatingLayer and floating.module.css. Native manual popovers preserve DOM ownership and escape clipping; positioning follows the anchor with viewport collision handling. modalLayer tracks the active library dialog so floating controls respect its scope and Toast can render within it. Older browsers use ordinary positioned layers. Shared compact typography is composed from typography.module.css, which the CLI resolves as a CSS dependency.

The public component contract is defined in COMPONENT_API.md. All 37 components expose named prop types and native customization attributes/ref on documented DOM targets. Value, checked, pressed, overlay and page state have explicit controlled/default props and change callbacks. Native form controls retain native event handlers; named Switch/Dropdown submit via hidden inputs. Shared utilities handle custom uncontrolled state, composed refs and form reset. API contract tests cover all component targets and state conventions, and the docs expose the conventions with copyable examples.

## Workflow and verification

Run `pnpm install`, then `pnpm dev` or `pnpm playground`. Use `pnpm registry` to regenerate source registry, `pnpm typecheck`, `pnpm build` and `pnpm test` for component and CLI verification.

The shared API regression suite includes 34 UI tests and 2 CLI tests. The API migration passed workspace typechecks, both production builds, and a Chrome smoke test covering toolbar geometry, layout switching, native dialog/project creation, questionnaire and accordion settings, theme switching and mobile overflow. All 37 documentation examples were extracted from the running site and typechecked against source installed by the CLI in a temporary consumer using the workspace's dependencies. The npm package dry run passed. The README screenshots were captured from the production playground before the API migration. These checks do not establish comprehensive accessibility, every individual interaction, or independent production builds from an installed npm tarball.
