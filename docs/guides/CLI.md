# CLI reference

Run the CLI in the target React project's root. Pin a published version for reproducible installations; use the actual locally built CLI for unreleased source.

| Command | Purpose |
| --- | --- |
| npx softsurface-ui@latest --help | Show supported commands |
| npx softsurface-ui@latest list | List registry IDs |
| npx softsurface-ui@latest init | Initialize configuration and styles |
| npx softsurface-ui@latest init --css src/styles/main.css | Choose an existing global stylesheet |
| npx softsurface-ui@latest add button input | Copy selected entries and dependencies |
| npx softsurface-ui@latest add --all | Copy all entries |
| npx softsurface-ui@latest diff button | Inspect changes for an entry |
| npx softsurface-ui@latest diff | Inspect all installed entries |
| npx softsurface-ui@latest update button | Update selected entries |
| npx softsurface-ui@latest update | Update all installed entries |

## Safe updates

The CLI tracks installed file hashes in softsurface.json. Review diff before updating. Add and update protect differing customized and untracked files; explicit --overwrite can replace them. Obtain permission before overwriting a customized file. Do not modify hashes to bypass conflict checks. Only add accepts --all.

## Local development

From a SoftSurfaceUI checkout, run pnpm registry. From the consumer project root, invoke node with the absolute path to the checkout's packages/cli/bin/softsurface-ui.mjs followed by diff, update or add. No npm publication is required. Install any printed dependencies.

## Troubleshooting

Check the actual registry with list. Check the configured directory and stylesheet import. Do not invent remove, search, remote registry or skill installation commands. Refer to [Installation](/docs/installation) for setup.
