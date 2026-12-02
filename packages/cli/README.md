# Soft Surface CLI

Copy editable React TSX and CSS Modules into an existing React TypeScript project. Node 20+ required.

```sh
npx softsurface@latest init
npx softsurface@latest add button input switch
npx softsurface@latest list
npx softsurface@latest diff
npx softsurface@latest update
```

The default directory is `src/components/ui`. Import its `styles/tokens.css` once in the application entry point. Import components directly from the copied `components/<name>/<Component>.tsx` files. React and CSS Modules are provided by the host project. No runtime Soft Surface package or icon dependency is required. Customize the local source freely.

`add --all` copies the complete registry. Updates preserve customized files unless you explicitly pass `--overwrite`; review changes with `diff` first. The CLI stores installation paths and file hashes in `softsurface.json`. Commit this file with the installed components.
