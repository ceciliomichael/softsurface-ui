# Installation

Requires Node.js 20+, React 19, TypeScript and CSS Modules support (for example Next.js or Vite). Run commands in the consumer root containing package.json.

## Initialize

```bash
npx softsurface-ui@latest init
```

The CLI creates softsurface.json and copies shared styles into src/components/ui by default. It detects an existing global stylesheet imported by a recognized entry point. If detection is ambiguous, specify its actual path:

```bash
npx softsurface-ui@latest init --css src/styles/main.css
```

## Add components

```bash
npx softsurface-ui@latest add button input switch
```

Install any external dependencies printed by the CLI. No runtime SoftSurfaceUI package import is needed.

## Import components

```tsx
import { Button } from "./components/ui/components/button/Button";

export default function Example() {
  return <Button variant="primary">Create project</Button>;
}
```

Adjust relative paths to your file and configured directory. Use @/ only if your project defines that alias. Import shared globals.css once at your root if the CLI did not integrate it automatically.

## Overlay scrollbars

For application-wide hover-only scrollbars without reserving layout space, install overlay-scrollbars and mount the copied OverlayScrollbars component once alongside the application content in your root layout. Keep globals.css loaded. Touch-only and forced-colors modes retain native scrollbars.

```bash
npx softsurface-ui add overlay-scrollbars
```

```tsx
import { OverlayScrollbars } from "./components/ui/components/overlay-scrollbars/OverlayScrollbars";

// In the application root:
<OverlayScrollbars />
```

## Verify and update

Run your project's typecheck and build. Read the [CLI reference](/docs/cli) for safe updates and the [theming guide](/docs/theming) for changing CSS variables. Copied source and softsurface.json belong in source control. The local documentation may describe features not yet published to npm; pin the release you actually use.
