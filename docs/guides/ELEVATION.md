# Elevation

Use elevation to communicate hierarchy rather than decorating every container. SoftSurfaceUI has four surface treatments that work with the shared light and dark palettes.

| Level | Surface token | Shadow token |
| --- | --- | --- |
| Flat | --ss-bg | none |
| Recessed | --ss-input | --ss-field-shadow |
| Raised | --ss-panel | --ss-panel-shadow |
| Floating | --ss-panel | --ss-floating-shadow |

Use flat surfaces for reading and table rows, recessed surfaces for inputs, raised surfaces for cards and panels, and floating surfaces for menus and overlays. Preserve original borders and shadow geometry when a control receives pointer or keyboard focus. Use shared focus feedback and semantic validation colors.

See [Design guidelines](/docs/design) and [Theming](/docs/theming) for the full design system.
