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

- The private source workspace exports the original 43 application controls and the Markdown component group. IconButton shares Button's source; Textarea shares Input's source. Markdown's related exports share cohesive nested source modules. Applications inside the monorepo import this source directly and include the shared CSS declaration file in their TypeScript configuration.
- The public CLI package and executable are named `softsurface-ui`. Its generated registry includes TSX, CSS Modules, utilities, tokens and CSS type declarations. Registry generation runs before packaging through the prepare script. The package name is independent of the private source workspace and the existing `softsurface.json` consumer configuration.
- The CLI copies selected files and recursively resolves local imports. Default installation is under `src/components/ui`, retaining the canonical component and utility directory structure. The CLI tracks installed names and file hashes in `softsurface.json`; updates reject customized files unless explicitly overridden.
- The generated registry includes nested Markdown component entries and external dependency metadata per source file. Resolution includes static and literal dynamic relative imports, and prints package-manager commands for the selected external dependency closure without modifying a consumer manifest. Markdown is distributed through the same CLI, not a separate npm UI package.
- Consumers import the copied globals.css once (which imports tokens.css); existing globals.css is preserved unless explicitly overwritten. Consumers and use local component imports. No compiled UI package, required icon library, remote registry server or Tailwind dependency is part of this distribution model.
- A public npm release requires checking ownership/name availability, selecting a license and verifying a packaged CLI in an independent project. Do not publish without explicit authorization. CLI integration tests verify dependency closure, complete source copying and customized-file protection.

## Applications

- The docs app uses Next.js 16.4.6, React 19.3.0, App Router, Cache Components, partial prefetching, React Compiler and Biome. Docs.tsx coordinates the overview, guides, searchable component catalog, references and a unified playground. Under apps/docs/src/components, shell owns hash navigation, contextual sidebar, mobile drawer, global search and appearance controls; pages owns page layouts; reference owns example tabs, usage-code generation, API filtering and section navigation; workspace owns the shared editor/preview shell and local drafts. Examples and customization metadata continue to use canonical source components.
- The playground opens directly in Markdown mode at #playground; #markdown-playground and #diagram-playground remain valid mode links. A single workspace preserves layout state across both modes while independent draft hooks store edited sources by preset in localStorage. No backend, external editor framework or new dependency is required.
- The Vite playground is a SoftSurfaceUI-branded workspace demonstration. App.tsx owns navigation, theme, shared project records and notifications. Projects.tsx handles search, filters, paging, table/grid views, pinning, creation, editing and deletion. Team.tsx displays searchable sample team records. Settings.tsx demonstrates form controls, preference tabs, questionnaires and disclosure. data.ts supplies typed fixture records. All data is local React state; there is no backend.
- Theme tokens use `data-theme="dark"` on the root element; light is the default. Both applications consume shared styles with CSS Modules. Development ports are 3100 (docs) and 3101 (playground).

## Component behavior

Vitest/jsdom and Testing Library cover input labeling/ref behavior, choice controls, numeric/range controls, accordion disclosure, tabs and menus, pagination, popover and toast dismissal, avatar fallback and original controls. The Switch is a native button with role="switch", aria-checked and a visible associated label. Drawer and AlertDialog reuse native Dialog, including its aligned actions footer. Ordinary dialogs and drawers dismiss on backdrop clicks by default; drawer hides the close icon, busy overlays block dismissal, and alert dialogs disable backdrop dismissal. Tabs replaces SegmentedControl. Accordion uses accessible buttons and inert collapsed content with grid-based transitions.

Select composes Dropdown for its visible combobox and retains a hidden native select solely for form submission, constraint validation and native change events. Calendar uses Dropdown directly for month/year navigation. Questionnaire composes existing choice controls with a controlled or uncontrolled answer record. Toggle wraps Button/IconButton with pressed semantics; ToggleGroup supports single or multiple selection. Dropdown, DropdownMenu, Popover and Tooltip share useFloatingLayer and floating.module.css. Native manual popovers preserve DOM ownership and escape clipping; positioning follows the anchor with viewport collision handling. modalLayer tracks the active library dialog so floating controls respect its scope and Toast can render within it. Older browsers use ordinary positioned layers. Shared compact typography is composed from typography.module.css, which the CLI resolves as a CSS dependency.

OverlayScrollbars is a source-copy client component mounted once in both consumer application roots. It uses delegated pointer and scroll events, frame-coalesced geometry reads and native scroll offsets to draw two draggable overlay thumbs. The internal scrollGeometry module identifies the scrollable ancestor per axis, computes full usable track travel and clips the paint against the visible rounded container. Layers are hosted in the active native dialog or popover when necessary. Shared globals hide native tracks only while the manager is enabled on fine-pointer devices outside forced-colors mode, so native scrolling and the no-manager fallback remain intact. NumberedTextarea supplies its measured gutter inset using a CSS custom property; native textarea editing and refs are unchanged.

Resizable is a source-copy layout group with direct panel and handle children. It uses a CSS grid with fixed handle tracks and fractional panel tracks, a scoped React context, and pure percentage constraint calculations. Handles resize adjacent panels through native pointer capture or keyboard events. Nested groups keep their own state. The documentation playground uses this same component and keeps its source and preview panels mounted when switching between split and single-panel modes.

Stepper is an independent source-copy navigation group using an ordered list, optional native buttons, the shared useControllableState hook, and CSS Module container queries. Stable item values drive selection; completion is inferred from order or explicitly overridden. Focus navigation follows the rendered orientation and does not itself select. Accessible step descriptions and status remain independent of decorative indicator overrides. Button uses an opt-in managed text stack for descriptions or wrapping and native label/description associations; the original single-line path and icon-only geometry remain unchanged. Neither component requires an extra dependency.

The public component contract is defined in COMPONENT_API.md. Components expose named prop types and native customization attributes/ref on documented DOM targets. Value, checked, pressed, overlay and page state have explicit controlled/default props and change callbacks. Native form controls retain native event handlers; named Switch/Dropdown and date/time pickers submit via hidden inputs. Shared utilities handle custom uncontrolled state, composed refs and form reset. API contract tests cover the original component targets and state conventions, with dedicated Markdown tests for rendering and interaction.

The shared focusModality client utility installs a single set of passive pointer/wheel and capture-phase keyboard listeners per document. Interactive registry entries import it automatically; no provider or caller setup is required. It records pointer versus keyboard navigation in data-ss-input on the document root, without intercepting input or moving focus. Ordinary focus selectors combine native focus visibility with the modality policy. Modifier-only keys and Escape/Space do not change pointer mode. Native forced-colors indicators remain independent. Focus never changes informational typography, component geometry or ordinary elevation.

Markdown uses react-markdown with GFM, directive and math syntax. Parser modules collect namespaced heading IDs, normalize callouts and directives, and validate URLs. Opt-in preserveWhitespace uses original source positions: the whitespace parser modules correct lazy quote boundaries with the configured parser and restore original coordinates, convert prose soft breaks into explicit break nodes, and derive block spacing from the rendered syntax tree. Lists and definitions retain valid semantic children with source-derived margins. Syntax-sensitive nodes are not rewritten, and generated component layouts retain their structure. Stable React renderer mappings compose existing UI components; the root context carries consumer rendering options so interactive children do not remount on ordinary content updates. Shiki and KaTeX are loaded by their respective renderers. Math is rendered with trust disabled. Markdown's diagram and mermaid fences both use the native Diagram component. See docs/MARKDOWN.md for the complete grammar and component entries.

The independent components/diagram source group owns diagram parsing, data validation, layout, SVG geometry, node/edge rendering, viewer controls and export. The viewer/ modules separate viewport rendering, navigation and pure camera geometry; a clipped, fixed-size camera viewport translates the SVG with independent X/Y coordinates. Wheel, pointer and keyboard input move the camera without allocating scrollable space or changing zoom. The camera has no scrollbar; OverlayScrollbars remains available for actual scrolling surfaces. Diagram owns separate inline and expanded zoom/reset states and keeps the inline viewport mounted; fullscreen uses scoped styles on the shared Dialog. It has no Mermaid, DOMPurify or layout-library dependency. A bounded grammar produces typed graph, sequence, timeline or chart models; graph layout ranks edges with cycle handling, nested groups and orthogonal routing. The layoutOptimization module provides deterministic permutation enumeration and crossing scoring for actor-inclusive use-case placement and compares forward/backward rank ordering for graph-based diagrams. Small use-case boundaries exhaustively search candidate slots; shortlisted candidates are rerouted with actual ellipse ports and collision-aware labels. Large boundaries retain a bounded center-line search. The umlNotation utility identifies notation-specific plain labels and translates ASCII stereotypes for display without changing authored source. It does not change chronological or otherwise semantic ordering. Activity syntax creates UML control-flow graphs with structured pre-test and post-test loops, using graph cycle handling and global ranks preserved across swimlanes; deployment syntax produces nested device and execution-environment containers with artifact nodes. React renders SVG text and allowlisted presentation attributes rather than user markup. Native node, edge and group components share the surface tokens and measured glyph alignment. The CLI supports the standalone diagram entry and individual component entries. The docs expose separate Diagram and Charts categories and playground modes. All 15 chart components are typed wrappers around the same viewer. Extended chart data is validated by chartModels and rendered by focused Cartesian, radial, distribution and hierarchical SVG modules. Chart frame, scales and statistics are shared; no external chart engine is used. ColorPicker is a standalone Forms component, using shared Popover, Input and Button with controlled state, native form reset and pure color conversions. docs/DIAGRAM.md and docs/CHARTS.md define the supported grammar and limits.

FieldVariant and fields.module.css share outline/ghost styling across fields while retaining the original defaults. PickerField composes Popover with a date trigger and form reset support. Calendar provides shared date selection, month/year navigation and multiple-month display. RangeSlider uses two native range inputs, tuple state and a selected-interval track. Tabs supports independent appearance, icons, indicators and orientation. The docs customization modules under examples/ group previews, API rows and copyable code; Docs merges them with base examples and derives dependency installation commands from both.

CommandPalette composes the existing native Dialog and shared controlled-state/ref utilities. Its pure search module ranks labels, aliases and metadata, and the grouped listbox uses active-descendant navigation on the search input. A dedicated opt-in shortcut hook respects the shared modal stack and handled key events. The docs search is a consumer of the public component rather than a separate search implementation.

## Workflow and verification

Run `pnpm install`, then `pnpm dev` or `pnpm playground`. Use `pnpm registry` to regenerate source registry, `pnpm typecheck`, `pnpm build` and `pnpm test` for component and CLI verification.

The regression suite includes component behavior, Markdown parsing/extensions/security, type and ref contracts, CLI dependency closure and installation tests. Browser scripts cover the original UI geometry and the Markdown renderer separately. The earlier customization expansion passed workspace typechecks, both production builds, Chrome overlay and variant behavior checks in a fresh CLI consumer, and 1,185 typography geometry measurements. These checks do not establish comprehensive accessibility, every variant permutation or cross-browser visual parity.
