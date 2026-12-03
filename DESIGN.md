---
name: DESIGN
description: Record useful, durable knowledge about the product and its design, including user workflows, interface conventions, and meaningful design decisions. Distinguish the implemented experience from confirmed decisions or intended direction. Update this document whenever there is useful information to preserve, whether or not implementation work has occurred.
---

## Styling convention

The default styling approach is plain CSS with shared values in `globals.css` and component styles in CSS Modules.

- **`globals.css`:** Define shared design values such as colors, spacing, fonts, and border radii as CSS custom properties, usually on `:root`. Keep resets, base fonts, and page defaults here. Load this file once at the app entry point or root layout.
- **CSS Modules (`*.module.css`):** Define each component's layout, appearance, responsive styles, and interaction states here. Use shared values from `globals.css` through `var(--variable-name)`. Modules can access these variables through the CSS cascade without importing `globals.css` again.

Keep values local when they belong to only one component. Create global variables for values that are reused or should stay consistent across the app, rather than turning every CSS value into a global variable.

## Soft Surface visual identity

- Typography must remain font-independent. Shared typography tokens define control text, line heights, and font weights. Managed compact labels compose the shared typography CSS Module for cap-height alignment with font-relative symmetric padding. Native inputs and selects retain native rendering and symmetric geometry. Older browsers retain ordinary line-box centering. Documentation defaults to the consumer font stack and offers system-ui, Geist, Inter, Segoe UI and Arial previews.

Soft Surface UI is the user's reusable signature design system, inspired by Relay. Maintain recognizable component shapes, neutral palettes, soft elevation, spacing and interaction patterns across products while allowing product-specific branding and accents.

- Library-wide tokens live in `packages/ui/src/styles/tokens.css` and use the `--ss-` prefix. Applications import shared styles/globals.css once, which loads tokens and baseline defaults. Consumer theme overrides belong in globals.css; component geometry belongs in CSS Modules. Component styling uses CSS Modules, not Tailwind.
- Use neutral light surfaces (#f7f7f7 page, #fff panel) and near-black dark surfaces (#090909 page, #111 panel). Reserve accent and semantic colors for meaningful information.
- Use subtle layered shadows with faint edges instead of prominent card and control borders. Cards and panels use a 14px radius; ordinary controls use 8px. Recessed fields, raised panels and floating menus/dialogs have distinct elevation levels.
- Primary buttons use neutral inverted foreground/background colors. Secondary controls use soft edges; ghost actions stay flat. Preserve destructive, invalid, disabled, hover and selected states.
- Maintain visible neutral keyboard focus feedback. Inputs and textareas retain transparent borders on ordinary focus, using the same recessed field shadow and subtle background feedback as Relay. Invalid fields retain red borders, and forced-colors mode retains a system focus indicator. Optional leading and trailing icons are decorative and do not replace input labels; buttons and dropdown triggers use neutral focus-visible outlines. Respect reduced motion; the default motion token is 150ms.
- Give adjacent interactive surfaces breathing room in both directions. Use a 4px vertical gap between compact dropdown options and sidebar navigation items, including links inside nested groups. Larger action groups, fields, cards and sections use context-appropriate larger gaps. Prefer parent flex/grid gap over blanket child margins. Keep scrollable rows from shrinking; hover and selected backgrounds must not touch. Flat table rows retain their deliberate contiguous layout and subtle separators.
- Custom dropdowns use controlled selection, a distinct selected background/checkmark, disabled states, keyboard navigation and outside-click dismissal. Floating panels use the shared positioning utility with native manual popovers where supported; they can flip or shift at viewport edges and escape clipping containers. Ordinary stacking tokens provide the fallback. Native dialogs remain in the browser top layer.
- The documentation site previews the real exported components, uses a searchable grouped sidebar, live examples, code copying, API references and a persisted light/dark theme. It demonstrates the design language with icon-led search, empty search results, compact navigation, consistent previews and API references. Remove redundant promotional text and unnecessary sidebar/footer labels. The Switch uses a fixed 44 ? 24px pill track, a shadowless 20px thumb, equal 2px insets and 150ms color/position transitions. Soft Surface neutral theme colors are used. Normal focus has no outline; keyboard focus retains a neutral indicator.

- Switch track and thumb dimensions must remain identical in checked and unchecked states. Only color and horizontal thumb position change. Keep ordinary keyboard focus feedback inside the track so it does not visually enlarge the switch.

- Switch track and thumb are drawn together in a 44 by 24 SVG viewBox, with radius 10 thumb at x=12 or x=32 and y=12. Mirror the SVG for RTL. Keep the native button for semantics and keyboard interaction. Verify rendered geometry and raster output at fractional scales.
- Checkbox and radio controls align their centered indicator with a label on the right. Animate indicator opacity/scale and control surface colors over the shared 150ms motion token; respect reduced motion and native high-contrast controls.
- Interactive controls use subtle, theme-aware hover feedback, including selected options, with no layout shift. Disabled controls remain visually inert. Passive indicators and non-interactive surfaces should not pretend to be clickable. App-specific label layout must use explicit classes rather than broad descendant selectors that override library components.

See `docs/DESIGN.md` for the short public-facing design overview and `docs/ROADMAP.md` for intended extensions.

- Drawer has no built-in close icon: use outside click, Escape, or caller-provided actions. Dialog/Drawer actions default to end alignment and may be aligned start or center. Destructive AlertDialog does not dismiss on backdrop clicks.
- Tabs adopts the segmented raised selection design and stronger inactive hover feedback; no separate SegmentedControl. Accordion expands and collapses with motion, rotates its chevron, and has no hover surface.
- Use short, reduced-motion-aware transitions for meaningful UI changes: modal fade, drawer slide, floating surface and toast entrance, tooltip fade/translation, tab selection, and accordion expansion. Avoid decorative animation on static content.

- Use a fixed, centered 16px SVG chevron for dropdowns, action menus and accordions. Long single-line control labels use ellipsis with full text retained in the DOM (and title where applicable). Text inputs truncate only when unfocused, so editing remains usable. Descriptions, form labels and body content wrap; tables retain horizontal scrolling rather than hiding data. Indicators and icons must not shrink.

- Close controls use centered 18px SVG icons in compact 30px buttons. Ordinary dialogs and drawers dismiss on outside clicks unless disabled or busy; alert dialogs require deliberate cancellation or confirmation. Toasts use explicit or timed dismissal. Alert dialog content and actions have balanced padding without a divider.

- Separator supports semantic or decorative horizontal and vertical lines. Select uses native single-select behavior with a fixed centered SVG chevron and truncated display value; Dropdown remains the custom listbox. Questionnaire composes existing radio and checkbox controls with controlled answers. Toggle and ToggleGroup use pressed button states, 4px group gaps, and native keyboard activation; single selection can be cleared. Popover supports preferred placement and alignment, viewport collision handling, controlled visibility, and outside-click or Escape dismissal. Toasts are hosted in the active library modal when one is open.

- Separator is a standalone line, not a card or surface. Demonstrate horizontal content separation and vertical inline separation directly on the documentation preview.
- Keep standard toolbar controls at 36px and use explicit 16px text line heights for consistent alignment. Single-line inputs use symmetric vertical padding to center the 16px text line box. Leading and trailing Input icons use centered 1em squares matching the 13px text size, with a 20px + 1em text inset and an approximately 8px icon-to-text gap. Avoid manual vertical offsets. Preserve the 30/36/44px control heights. Playground navigation is left-aligned and uses a flat selected background. Search and filter actions use icons; table/grid layout switching uses accessible icon-only toggles.
- Follow COMPONENT_API.md for consistent prop names, customization targets and useful defaults. Button, Input, Dropdown, Select and NumberInput support 30/36/44px sm/md/lg sizes. Managed text-adjacent icons in Button, Input, Dropdown, DropdownMenu, Alert and text-labeled ToggleGroup use centered, nonshrinking 1em squares sized to their accompanying text. Toggle and text-labeled menu/popover triggers inherit Button slots. Keep standalone icon actions, chevrons, state indicators and illustrations at their dedicated sizes; Popover and DropdownMenu accept caller-owned trigger content and trigger props.
