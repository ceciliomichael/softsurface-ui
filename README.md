# SoftSurfaceUI

A React component library built around quiet surfaces, neutral colors and consistent interactions. Copy the components into your application and make them your own.

![SoftSurfaceUI workspace demo in light mode](docs/assets/playground-light.png)

## Why I built it

I wanted my applications to share a recognizable visual language without having to rebuild the same controls every time. SoftSurfaceUI grew out of the interface patterns I used in Relay: recessed fields, subtle elevation, neutral light and dark palettes, and compact controls that feel consistent across an entire application.

I also wanted to keep the styling simple. The components use React, TypeScript, plain CSS Modules and shared CSS variables. There is no Tailwind configuration to maintain and no required icon library.

The CLI copies the source into your project rather than making you depend on a compiled UI package. You can change the markup, behavior and styles directly.

## Documentation for humans and agents

The documentation website exposes dedicated component and guide URLs, interactive previews, copyable code, Markdown references, and one portable Agent Skill. Build or run the website from this checkout:

```sh
pnpm dev
pnpm --filter @softsurface/docs build
```

Run `pnpm --filter @softsurface/docs generate` to generate all Markdown references, the public llms.txt and llms-full.txt, registry metadata, and the complete SoftSurfaceUI skill. Website outputs in apps/docs/public are ignored; generated skill references in skills/softsurface-ui/references are committed with source changes. Install the skill with `npx skills add ceciliomichael/softsurface-ui --skill softsurface-ui` after pushing the complete skill to GitHub. No SoftSurfaceUI npm publication is required.

For production, set `NEXT_PUBLIC_DOCS_URL` to the actual HTTPS origin before the build; canonical metadata, sitemap and llms.txt links then use that origin. Local builds intentionally use relative documentation links instead of an invented domain.

See [the offline agent entry point](docs/llms.txt), [AI integration](docs/guides/AI.md), and [official skill instructions](skills/README.md).

## Getting started

The CLI is designed for React TypeScript projects using Node.js 20 or newer. Once the npm package is published, install components with:

```sh
npx softsurface-ui@latest init
npx softsurface-ui@latest add button input switch
```

Initialization detects an existing global CSS import in recognized React entry points, inserts the shared stylesheet import, and records the path in `softsurface.json`. If detection is inconclusive, run `npx softsurface-ui@latest init --css src/styles/main.css` with your actual stylesheet path. Alternatively, import the shared stylesheet manually once in your app entry point or root layout:

```tsx
import "./components/ui/styles/globals.css";
```

Import components from their local files, adjusting the paths for your project:

```tsx
import { Button } from "./components/ui/components/button/Button";

export default function App() {
  return <Button variant="primary">Create project</Button>;
}
```

The default installation directory is `src/components/ui`. The CLI resolves shared utilities and component dependencies automatically. It records installed files in `softsurface.json`.

For application-wide hover-only overlay scrollbars, install `npx softsurface-ui@latest add overlay-scrollbars` and mount the following component once, alongside your application content (including in a Next.js root layout):

```tsx
import { OverlayScrollbars } from "./components/ui/components/overlay-scrollbars/OverlayScrollbars";

// Inside your application root:
<OverlayScrollbars />
```

The overlay uses the existing scrollbar size and color tokens, preserves native scrolling and avoids reserved scrollbar space. Touch-only, forced-colors and applications without the manager retain native scrollbars.

| Command | Purpose |
| --- | --- |
| `init [--css <path>]` | Initialize configuration, shared styles and stylesheet integration |
| `list` | List available components |
| `add button input` | Copy selected components |
| `add --all` | Copy the entire library |
| `diff` | Inspect differences from the registry |
| `update` | Update installed components that have not been customized |

The global stylesheet imports tokens.css. Customize theme variables in globals.css; the CLI preserves existing global styles unless explicitly overwritten. Existing consumers can run update and replace their tokens.css import with globals.css. Customized files are protected. Review differences before using the explicit `--overwrite` option.

For split editors, sidebars and stacked panels, install `npx softsurface-ui@latest add resizable`. Import `Resizable`, `ResizablePanel` and `ResizableHandle` from the copied `components/resizable/Resizable` file. The group manages percentages, adjacent constraints, pointer dragging and keyboard resizing. The default handle matches the documentation playground.

## Components

Application interface components:

| Category | Components |
| --- | --- |
| Actions | Button, IconButton, ButtonGroup, DropdownMenu, Toggle, ToggleGroup, FindReplace |
| Forms | Input, Textarea, Switch, Dropdown, Select, Checkbox, RadioGroup, Slider, NumberInput, FormField, Questionnaire |
| Data display | Card, Badge, Table, Avatar, Accordion, Progress, Skeleton, EmptyState, Separator, Resizable |
| Navigation | Sidebar, Tabs, Stepper, Breadcrumb, Pagination |
| Overlays | Dialog, AlertDialog, Drawer, Tooltip, Popover |
| Feedback | Alert, Toast, Spinner |

Use FindReplace for editor-independent search and replacement with literal or regex matching, match navigation, optional case preservation and responsive controls. Use CodeEditor for editable source with Monaco's continuous multiline selection, shared Shiki highlighting, optional toolbars and FindReplace. Textarea is a standard multiline form field; the numbered variant is removed. Use Sidebar for grouped application navigation, floating or flush surfaces, icon-rail and offcanvas collapse, and mobile drawers. Use Stepper for controlled or uncontrolled workflows, with horizontal/vertical layouts, four visual variants, optional connectors and customizable indicators. Use Button's optional description, align and wrap props for multiline action rows while preserving ordinary button behavior. The CLI installs Stepper with `npx softsurface-ui@latest add stepper` once the updated registry is released.

### Markdown and rich content

Use the existing CLI to copy the complete Markdown renderer or individual components:

```sh
npx softsurface-ui add markdown
# Or install just code-block, markdown-callout, etc.
```

Follow the dependency commands printed by the CLI. There is no separate Markdown UI package.

```tsx
import { Markdown } from "./components/ui/components/markdown/Markdown";

<Markdown content={"# Project notes\n\n- [x] Ready\n- [ ] Review"} />
```

CommonMark, GFM, syntax-highlighted code, callouts, media, math, diagrams and safe rich directives use the same SoftSurfaceUI tokens and reusable controls. See the [complete Markdown syntax and API guide](docs/MARKDOWN.md).

### Native diagrams

```sh
npx softsurface-ui add diagram
```

The native Diagram engine uses React, TypeScript, CSS Modules and SVG only. It provides automatic layout, reusable diagram nodes, centered semantic labels, zoom, pan, expanded preview with a single toolbar, PNG clipboard copying and PNG downloads of the complete diagram at up to 2× native resolution (4096px maximum on the longest side). No Mermaid or external layout dependency is needed. Flowcharts, class, state, activity, deployment, use-case, sequence, ER, mindmap and Gane–Sarson data flow diagrams work directly or in Markdown. DFD levels are authored separately: Level 0 is context, Level 1 shows major processes and Level 2+ decomposes processes. DFDs default to horizontal layout. Diagram and chart viewers support one-finger pan and two-finger pinch zoom on touchscreens. Dedicated XYChart, PieChart and GanttChart components share the same viewer and support custom colors, with separate Charts documentation and playground. Install individually with `npx softsurface-ui@latest add xy-chart pie-chart gantt-chart`. Existing chart source in Diagram and Markdown remains supported. See [Diagram syntax and API](docs/DIAGRAM.md) and [Charts](docs/CHARTS.md).

## Make it yours

The same API conventions apply throughout the library. Every component exposes its named TypeScript props, native styling and accessibility attributes, and a ref to its documented element. Use simple defaults or control state yourself:

```tsx
<Switch label="Notifications" defaultChecked />
<Input aria-label="Search" placeholder="Search projects..." />
<Button size="sm" leadingIcon={<PlusIcon />}>New project</Button>
```

For controlled state, pass the value and its matching callback:

```tsx
const [enabled, setEnabled] = useState(true);

<Switch label="Notifications" checked={enabled} onCheckedChange={setEnabled} />
```

Value callbacks use explicit names such as `onValueChange`, `onCheckedChange` and `onOpenChange`. Native `onChange` remains a React event handler on native fields. Icons can come from any React icon library or your own SVGs. See [Component API](COMPONENT_API.md) for the full conventions, customization targets and migration notes.

Change the CSS variables or edit the copied CSS Modules. The default theme is light; setting `data-theme="dark"` on the root element switches to dark mode.

Typography and compact-label alignment are shared across components without requiring a particular font. The docs include a font selector. Custom floating overlays support viewport collision handling and nested dialogs in browsers with native popover support; older browsers use ordinary positioned layers.

```css
:root {
  --ss-accent: #2458b7;
  --ss-card-radius: 14px;
  --ss-control-radius: 8px;
}
```

![SoftSurfaceUI workspace demo in dark mode](docs/assets/playground-dark.png)

## Run the repository locally

```sh
pnpm install
pnpm dev
```

The documentation is served at http://localhost:3100.

```sh
pnpm playground
```

The interactive workspace demo runs at http://localhost:3101. It includes project creation, filtering, pagination, editing, confirmation dialogs, team views, preferences and theme switching. Sample data lives in React state.

## Repository structure

```text
apps/docs/         Documentation and component previews
apps/playground/   Interactive React + Vite workspace
packages/ui/       Canonical TSX, CSS Modules and tokens
packages/cli/      Source registry generator and installation CLI
docs/              Design notes and screenshots
```

## Development and releases

```sh
pnpm registry
pnpm format
pnpm typecheck
pnpm test
pnpm build
```

Only the CLI needs to be published to npm. The generated registry bundles the component source. A GitHub repository or separate registry server is not required. The test command covers UI behavior, shared API contracts and CLI registry installation. Verify the packed CLI in an independent consumer project before public distribution.

For the first release, confirm the package name and license, sign in with `npm login`, then inspect the tarball in `packages/cli` with `npm pack --dry-run`. Publish with `npm publish --access public` only after verifying the package.

For subsequent releases, update the source, run the verification commands above, then from `packages/cli`:

```sh
npm version patch --no-git-tag-version
npm pack --dry-run
npm publish
```

Use a minor version for new compatible features and a major version for breaking changes. Users can run `npx softsurface-ui@latest update` to bring unmodified local files up to date.

## AI coding agents

Give your coding agent [docs/llms.txt](docs/llms.txt) for installation commands, component imports, API conventions, customization and safe updates. The guide uses the current CLI name, `softsurface-ui`; existing projects retain their `softsurface.json` configuration.

## Project status

SoftSurfaceUI is a personal design system under active development. The goal is a practical, reusable foundation for React applications, not a dependency on a particular framework or design trend.

See [design notes](docs/DESIGN.md) and the [roadmap](docs/ROADMAP.md).
