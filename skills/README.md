# SoftSurfaceUI agent skill

One portable skill, installed with the standard Agent Skills CLI:

```bash
npx skills add ceciliomichael/softsurface-ui --skill softsurface-ui
```

Use -g for a global installation. Choose the relevant agent; the CLI manages .agents/skills and agent-specific paths. The command works against the GitHub repository once the complete skill is committed and pushed. For unreleased local changes, substitute the absolute checkout path.

The maintained SKILL.md is in softsurface-ui/. Generate its bundled references with `pnpm --filter @softsurface/docs generate`. Commit the generated references alongside source changes so GitHub-based installation includes the entire skill. The website publishes identical Markdown files. No custom npm installer or manual archive extraction is required.

See [Agent integration](../docs/guides/AI.md). Installed UI source and the actual registry remain authoritative.
