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

Rebuild the UI package after editing its source so both applications consume the current packaged output. Install a local tarball into another React project using `npm pack` in packages/ui after building. No npm release has been made.

Import `@softsurface/ui/styles.css` once, then import components from `@softsurface/ui`. Set the root data-theme attribute to dark or light. React 19 is a peer dependency.

See docs/DESIGN.md and docs/ROADMAP.md.

## Publishing to npm

The proposed package name is `@softsurface/ui`. Before publishing, confirm that you own the npm user or organization scope, that the package name is available to you, and that you have chosen a license for distribution. If needed, rename the package and update workspace imports before release. Enable npm two-factor authentication.

From the workspace root, run:

```sh
pnpm test
pnpm build
cd packages/ui
npm pack --dry-run
npm login
npm publish --access public
```

The public publish command makes the package publicly downloadable. Do not run it until the release is approved. For subsequent releases, increment the package version and publish again. On another device, install the published package using `pnpm add @softsurface/ui` (or the final package name).
