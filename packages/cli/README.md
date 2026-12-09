# SoftSurfaceUI CLI

Copy editable React TSX and CSS Modules into an existing React TypeScript project. Node 20+ required.

```sh
npx softsurface-ui@latest init
npx softsurface-ui@latest add button input switch
npx softsurface-ui@latest list
npx softsurface-ui@latest diff
npx softsurface-ui@latest update
```

The default directory is `src/components/ui`. `init` detects a single existing global CSS file imported by a recognized entry point (Next.js App/Pages Router, React/Vite, Create React App, Remix or React Router), adds an import of the shared `styles/globals.css`, and records `globalCss` in `softsurface.json`. Existing relative direct or transitive imports are recognized. Detection is conservative: alias imports, custom entry points, and ambiguous stylesheets may require `init --css src/styles/main.css` with your actual project-relative path, or a manual import in the entry point. Existing application CSS is preserved; re-running init does not duplicate a recognized import. Import components directly from the copied `components/<name>/<Component>.tsx` files. React and CSS Modules are provided by the host project. No runtime Soft Surface package or icon dependency is required. Customize the local source freely. The shared globals.css imports tokens.css and provides shared defaults. Existing shared globals.css is preserved unless --overwrite is supplied.

`add --all` copies the complete registry. Updates preserve customized files unless you explicitly pass `--overwrite`; review changes with `diff` first. The CLI stores installation paths and file hashes in `softsurface.json`. Commit this file with the installed components.

Install CodeEditor with `npx softsurface-ui add code-editor` when the containing release is available. The CLI reports Monaco and Shiki dependencies for installation in the consumer. CodeEditor uses bundled local Monaco workers (modern Next.js/Vite) and the shared code surface and FindReplace. The old numbered Textarea variant has been removed; normal Textarea has no editor-engine dependencies.

FindReplace can be installed with `npx softsurface-ui add find-replace` after a release containing it is available. Import FindReplace and useFindReplace from `components/find-replace/FindReplace`; the CLI resolves the matching logic, styles and existing controls without adding an external package.

The upcoming Sidebar source can be installed with `npx softsurface-ui add sidebar` after a release containing it is available. Import Sidebar, SidebarBrand, SidebarHeader, SidebarContent, SidebarGroup, SidebarItem, SidebarFooter, SidebarToggle, SidebarDrawer and useSidebar from components/sidebar/Sidebar. Groups and icons are optional; use React nodes such as SVGs or favicon images for custom icons.

Install Stepper with `npx softsurface-ui@latest add stepper` once available in the published registry. Import Stepper and its named props/types from the copied components/stepper/Stepper file. It resolves only its own source, styles and shared utilities. Button supports optional description, align and wrap props with the existing native button and icon slots.

Components export named props types and support native customization attributes and refs. Use `defaultValue`, `defaultChecked` or `defaultOpen` for simple local state, and `value`/`onValueChange`, `checked`/`onCheckedChange` or `open`/`onOpenChange` for caller-controlled state. Native fields retain React event handlers. When upgrading older copied source, rename ambiguous value callbacks from `onChange` to the explicit value/checked callback, and overlay `onClose` to `onOpenChange`. Pagination uses `onPageChange`; Questionnaire uses `value`; Accordion uses a defaultValue array of expanded IDs. Input's visual size uses sm/md/lg, and native character-width hints use htmlSize. Popover uses triggerProps.variant.
