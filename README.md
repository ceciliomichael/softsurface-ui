# Soft Surface UI

Personal React design system inspired by Relay's neutral palettes and soft elevation.

## Local development

```sh
pnpm install
pnpm --filter @softsurface/ui build
pnpm dev
```

Next.js documentation: http://localhost:3100.
Independent React/Vite playground: `pnpm playground` (http://localhost:3101).

```sh
pnpm test
pnpm typecheck
pnpm build
```

Rebuild the UI package after editing its source so both applications consume the current packaged output. Install a local tarball into another React project using `pnpm pack` in packages/ui after building. No npm release has been made.

Import `@softsurface/ui/styles.css` once, then import components from `@softsurface/ui`. Set the root data-theme attribute to dark or light. React 19 is a peer dependency.

See docs/DESIGN.md and docs/ROADMAP.md.
