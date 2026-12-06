---
name: user-preferences
description: Use this file for durable information the AI should carry forward: the user's preferences for how the AI should work and respond (including writing, explanations, tone, and format) and other long-term lessons the user wants remembered. Keep entries concise, actionable, and clear about what is a confirmed preference versus context. Don't treat one-off requests as lasting preferences or present uncertain inferences as facts. Do not record sensitive personal information or secrets. Follow the latest explicit instruction when preferences conflict.
---

- The user wants a recognizable, reusable personal design language across projects: neutral light and near-black dark surfaces, soft layered shadows, smooth interactions and consistent component geometry.
- The user prefers a single documentation playground that switches between Markdown and Diagram, with ample editor/preview space on desktop and usable mobile controls. Preserve navigation and line-tab underlines close to the text and aligned to the label rather than the control edges. Currently trying 1.5px thickness.
- The user wants SoftSurfaceUI to be adaptable beyond its default visual style. Provide consistent global and scoped CSS radius customization, and native numbered source textareas without adding an external editor dependency.
- The user prefers consistent 1.5px visual strokes for built-in icons, diagram connectors and selection indicators. Preserve the 5:4 diagram dash pattern; do not add solid terminal extensions that visually join dashes. Arrowheads should meet the outside of the painted node border without overlap.
- Use plain CSS, CSS Modules and shared CSS variables rather than Tailwind. Do not add unnecessary UI libraries.
- Keep small visible gaps between adjacent interactive items, especially dropdown options and vertically stacked sidebar navigation items. Use 4px for compact groups and larger gaps where appropriate; avoid touching hover/selected backgrounds.
- When creating Next.js apps under the templates workspace, use the user's existing `D:\templates\template` as the foundation and preserve the original. Adapt configuration to the consumer when necessary.
- Keep SoftSurfaceUI usable in both Next.js and ordinary React projects. Documentation and playground consume the canonical source; regenerate the CLI registry before releasing. Use the SoftSurfaceUI name in portfolio-facing playground branding. Capture real application screenshots for the README and write in natural, specific language without em dashes or generic promotional copy.
- The user wants to eventually install the library on other devices through npm. Local packaging is not the same as publishing; confirm registry scope, licensing and release approval before publishing.
- After completed work, perform relevant verification and create a local Git commit with a meaningful title and descriptive body. Report actual results and any unverified behavior. Never commit secrets or generated build output.

- Match Relay's input focus treatment: no prominent ordinary focus outline or dark border; use restrained shadow/background changes and preserve validation and high-contrast accessibility. Icons are optional decorative slots, not a mandatory icon-library dependency.
- Keep the documentation site professional and purposeful: remove redundant slogans, sidebar footer text and technology labels. The user supplied their preferred prior-project Switch: retain the 44×24px pill track and centered slide. The user explicitly selected a 1.5px inset and corresponding 21px thumb; keep the original Soft Surface neutral colors and no thumb shadow. Do not revert to the smaller 36×21px design.

- The user expects optically centered selection indicators, equal switch thumb insets on both ends and smooth hover/toggle feedback across interactive components. Keep dimensions stable and place checkbox/radio labels beside controls, not below them.
- In use-case diagrams, the user requires human actors on the left, non-human actors on the right, and straight connectors for associations, include/extend dependencies and generalizations. Lines must not run through nested boundary headings or unrelated text. Include and extend labels must be centered on their own relationship lines, not placed beside them. Complex use cases should spread across two dimensions based on relationships, not be forced into a vertical sequence.

- TideCode's `src/components/ui/Switch.tsx` is a reference for Switch spacing and centering only. The user explicitly does not want TideCode's colors copied. Verify both states in a real browser rather than relying on CSS inspection alone.

- The user prefers drawers without an X, dismissible by backdrop or caller-supplied actions; dialog actions should support right alignment. Use one Tabs component with segmented styling and visible inactive hover. Accordions should animate both directions without hover backgrounds. Apply useful reduced-motion-aware animations consistently, not gratuitously.

- Keep dropdown chevrons vertically centered, and consistently constrain long text in compact controls with ellipsis. Preserve full text and allow descriptive content to wrap rather than clipping it.

- Use consistent SVG X icons with compact hover targets instead of tiny text glyphs. Keep ordinary overlay dismissal intuitive, destructive confirmation intentional, and alert-dialog spacing balanced.

- The user approved separate native Select and custom Dropdown components, a Questionnaire composing selection controls, a reusable Separator, Toggle and ToggleGroup, and enhancement of the existing Popover rather than duplication.
- The user requires a consistent, predictable component API that is approachable for beginners and flexible for experienced developers. Follow COMPONENT_API.md for every future component. Prefer useful uncontrolled defaults, explicit typed value callbacks, native events where meaningful, native attributes and refs, and optional caller-owned icons. Do not require application CSS to repair default control geometry.

- Shared globals.css must be installed with components so consumers receive the same baseline as the demos. Keep component alignment in component CSS Modules and preserve consumer global customizations.
- The user wants reusable, composable variants so AI agents do not recreate visual alternatives. Inspect existing props and examples first, prefer supported customization and composition, preserve defaults and avoid duplicate components. Tabs must support combinations such as line indicator, ghost selection and stacked caller-provided icons. Dropdown must prevent option clicks from implicitly activating a surrounding label. Update docs previews and API references alongside implementation. Once the entire implementation scope is approved, continue through all phases and verification without repeated approval requests.
