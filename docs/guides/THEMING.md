# Theming

SoftSurfaceUI uses shared CSS variables for its light and near-black dark themes. Load `styles/globals.css` once in your application.

## Customize tokens

Override variables in your own stylesheet after the shared import. Keep the copied component files unchanged for ordinary theme customization.

| Token | Purpose |
| --- | --- |
| `--ss-bg` | Application background |
| `--ss-panel` | Raised surface |
| `--ss-panel-2` | Secondary surface |
| `--ss-text` | Primary text |
| `--ss-muted` | Secondary text |
| `--ss-accent` | Links and meaningful accents |

The interactive examples above show the actual tokens and corner radii. The [complete token reference](/docs/reference/tokens.md) lists every declaration.

## Keep themes accessible

Check text contrast, hover, disabled and validation states in both themes. Scope overrides to an ancestor if only one area of your application needs a different look.

See [Styling](/docs/design) and [Elevation](/docs/elevation).
