# SoftSurfaceUI CLI

Copy editable React TSX and CSS Modules into an existing React TypeScript project. Node 20+ required.

```sh
npx softsurface-ui@latest init
npx softsurface-ui@latest add button input switch
npx softsurface-ui@latest list
npx softsurface-ui@latest diff
npx softsurface-ui@latest update
```

The default directory is `src/components/ui`. Import its `styles/tokens.css` once in the application entry point. Import components directly from the copied `components/<name>/<Component>.tsx` files. React and CSS Modules are provided by the host project. No runtime Soft Surface package or icon dependency is required. Customize the local source freely.

`add --all` copies the complete registry. Updates preserve customized files unless you explicitly pass `--overwrite`; review changes with `diff` first. The CLI stores installation paths and file hashes in `softsurface.json`. Commit this file with the installed components.

Components export named props types and support native customization attributes and refs. Use `defaultValue`, `defaultChecked` or `defaultOpen` for simple local state, and `value`/`onValueChange`, `checked`/`onCheckedChange` or `open`/`onOpenChange` for caller-controlled state. Native fields retain React event handlers. When upgrading older copied source, rename ambiguous value callbacks from `onChange` to the explicit value/checked callback, and overlay `onClose` to `onOpenChange`. Pagination uses `onPageChange`; Questionnaire uses `value`; Accordion uses a defaultValue array of expanded IDs. Input's visual size uses sm/md/lg, and native character-width hints use htmlSize. Popover uses triggerProps.variant.
