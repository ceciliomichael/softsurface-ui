# Architecture

pnpm workspace: packages/ui is a React 19/TypeScript library with CSS Modules. Vite bundles JS and CSS, TypeScript generates declarations. React is externalized as a peer dependency; the package entry is marked use client for Next.js compatibility. The docs and playground consume the built package, not application-specific source copies. The docs use Next.js App Router; the playground uses Vite. No Next.js dependency in the library. No Tailwind.

The documentation app adopts the existing Next.js template configuration, React Compiler, Geist fonts and TypeScript settings. Keep the workspace package dependency and the custom documentation content; do not modify the original template.
