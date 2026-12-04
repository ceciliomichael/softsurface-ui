# SoftSurfaceUI component API

This is the contract for existing and future components. It applies to the canonical TSX source, the CLI registry, documentation examples and application consumers. The aim is a useful default that takes a few props, with enough access for complex applications without adding a UI framework dependency.

## Public props and DOM access

Export a named `ComponentNameProps` type for every component. Use React 19 native attribute/ref types (`ElementProps`, `RootProps` in utilities/types.ts) and omit only attributes that conflict with the component's semantics. Merge caller className with internal classes; forward style, id, data-* and ARIA attributes to the documented element. Never accidentally pass component-specific props to the DOM. Preserve internal semantics such as role, aria-expanded and aria-checked. Compose necessary native handlers rather than replacing caller handlers silently; respect preventDefault where appropriate.

The customization target is the primary native control for single-input components, the trigger button for Dropdown, Select and Switch, the actual table for Table, the native dialog for Dialog, Drawer and AlertDialog, and the outer container for composite and display components. The label wrapper or visual decoration is not the control's ref target. DropdownMenu and Popover accept triggerProps for the actual trigger. Table accepts wrapperClassName for the overflow container. Use the copied CSS Module for other internal styling; do not expose a large set of hypothetical slot classes.

## State and events

| Purpose | Controlled | Uncontrolled | Change notification |
| --- | --- | --- | --- |
| Selection or value | value | defaultValue | onValueChange(nextValue) |
| Checkbox or switch | checked | defaultChecked | onCheckedChange(nextChecked) |
| Toggle | pressed | defaultPressed | onPressedChange(nextPressed) |
| Overlay visibility | open | defaultOpen | onOpenChange(nextOpen) |
| Pagination | page | defaultPage | onPageChange(nextPage) |

Use the native onChange event for native inputs, textareas, checkboxes and selects. Slider and NumberInput also retain native onChange for direct native edits; use onValueChange for every numeric change, including NumberInput's step buttons. Do not call a value callback onChange. Use onClick for actions; use onSelect for action-menu items. Keep controlled state owned by the caller, use local state when the controlled prop is undefined, treat null as a real value, and never require a callback for an uncontrolled component. Do not mix controlled and default props in the same usage or switch modes during a component's lifetime.

Use the shared useControllableState hook when a custom interactive control needs internal state. Use native defaultValue/defaultChecked where browser behavior suffices. Use useMergedRef when internal DOM access and a caller ref are both needed. Use useFormReset for custom value/checked controls backed by a native form element. A reset restores the initial uncontrolled value without firing a change callback; controlled values remain caller-owned.

Input, Textarea, Checkbox, RadioGroup, NumberInput and Slider use native form controls. Select renders Dropdown for its visible combobox and keeps an internal native select for submission, required constraint validation and native change events. Failed required validation focuses the visible trigger when it is the first invalid field and displays the native validation message inline. Switch and Dropdown submit through hidden inputs when name is provided: Switch submits value (default "on") only while checked, Dropdown submits the selected value. Disabled controls do not submit. Use Checkbox or Select when native required constraint validation is needed; hidden inputs do not implement native required validation. FormField supplies the visible label and description/error IDs; callers associate htmlFor/id and aria-describedby and pass required/aria-invalid to the actual control. Questionnaire manages an answer record; serialize that record explicitly for submission.

Accordion value is an array of expanded item IDs. ToggleGroup uses string | null for single selection and string[] for multiple. Tabs defaults to the first enabled tab, Slider defaults to min, NumberInput defaults to null, Pagination starts at 1, Dropdown starts empty, boolean controls start false. Dialog/Drawer/AlertDialog/Toast are closed by default; callers open them via controlled state or defaultOpen. Controlled AlertDialog confirmation runs onConfirm and leaves closing to the caller; uncontrolled confirmation closes automatically. This lets callers keep asynchronous confirmation visible with busy. Popover and DropdownMenu have built-in triggers.

## Appearance and icons

Do not require Geist or any specific font. Use the shared typography tokens and typography.module.css for managed compact labels and native single-line fields. Where supported, center managed labels using cap-to-baseline metrics with extra ink space, and balance native field padding using font-relative cap metrics without trimming the editing line box. Preserve the label line spacing, total native padding, standard control heights, glyphs and editing behavior. Use ordinary line-box centering as the fallback. Do not introduce per-font vertical translations or require application CSS to correct default alignment. Optical ink bounds can still vary with individual glyphs, language and font.

Import shared styles/globals.css once. It loads tokens and establishes the global box-sizing and typography baseline. Components own their internal alignment and must not depend on documentation or playground layout CSS.

Use size="sm" | "md" | "lg" for ordinary controls with multiple useful sizes. Standard single-line controls target 30, 36 and 44px respectively. Do not apply button sizes to components for which they have no meaning. Input's htmlSize is the native character-width hint; size is the visual size. Textarea retains rows/cols. Button variants are primary, secondary, ghost, destructive, outline and link; Toggle variants are ghost, outline and solid. Tone denotes semantic status (neutral, success, warning, danger), not layout or size.

Use variant for visual appearance, size for dimensions, tone for semantic color, orientation for axis, and align for alignment. Keep independent choices composable: Tabs supports default/line/ghost, selectedStyle, indicator, iconPosition, orientation, size and fullWidth; TabItem.icon is decorative. Horizontal fullWidth distributes tabs, while vertical fullWidth stretches tabs within a bounded list. Default props retain the established appearance. FieldVariant (default/outline/ghost) is shared by Input, Textarea, NumberInput, Dropdown, Select and all date/time pickers through fields.module.css. Card supports default/outline/flat/recessed; Badge supports soft/solid/outline/ghost independently of tone. Table uses cellAlign to avoid overriding the native table align attribute. Inspect the actual exported props and live customization examples before creating any new component or applying custom CSS.

Calendar and its pickers use local YYYY-MM-DD dates, DateRange objects with nullable start/end, HH:mm time, and YYYY-MM-DDTHH:mm local date-time strings. Calendar supports 1-3 months and buttons/dropdown navigation; DateRangePicker supports one or two months. DateTimePicker commits its draft on Apply. Named date/time pickers submit hidden inputs; complete ranges serialize as JSON. RangeSlider is a distinct behavioral control: it uses two labeled native range inputs and value/defaultValue/onValueChange with a [number, number] tuple, prevents crossed thumbs, and submits nameMin and nameMax for a supplied name. Its ref and native customization attributes target the outer group.

Prefer leadingIcon and trailingIcon when a control has decorative icon slots. Dropdown supports leadingIcon and optional option icons. Use iconOnly with an accessible label and supplied icon content for Toggle/ToggleGroup and menu/popover triggers; use IconButton for standalone icon actions. Popover and DropdownMenu accept triggerContent and triggerProps. Icons are caller-supplied React nodes and must never require a specific icon library. Managed text-adjacent icon slots use centered 1em squares; standalone icon actions and functional indicators retain their dedicated sizes. Arbitrary custom children remain caller-controlled. Decorative icons are hidden from assistive technology; the button or field still needs an accessible name. Maintain centered geometry, stable focus and hover, and support reduced motion. Use shared CSS variables for cross-component values and CSS Modules for local styling.

## Accessibility and examples

Built-in Dropdown protection: Prevent option clicks from triggering unintended label activation. Preserve keyboard selection and focus restoration. Checkbox and RadioGroup card variants retain native labels and controls.

Use the shared floating-layer utility for custom anchored overlays. Native Dialog, Drawer and AlertDialog use the browser top layer; anchored panels use native manual popovers where supported and respect the active library modal. Preferred placement can flip or shift to fit the viewport. Toast notifications render within an active library dialog when necessary. Preserve nested Escape dismissal, outside-pointer dismissal and focus restoration; do not solve clipping by increasing arbitrary z-index values. Browsers without native popovers retain ordinary positioning, which cannot escape every ancestor clipping context.

Keep native semantics when possible. Preserve labels, accessible names, disabled behavior, keyboard navigation, focus management, visible focus feedback and dismissal. A tooltip associates its description with a single element child and does not add a redundant tab stop; custom child components must forward tabIndex and aria-describedby. Text or multiple-child content uses a focusable wrapper. Do not use an icon as the only accessible name. Document limitations rather than claiming support for every behavior.

A component's docs must include a minimal copyable example, controlled example where useful, exported prop type, defaults, the customization target and any meaningful form/keyboard behavior. Examples must use the actual source components. Avoid snippets with undefined variables or undeclared dependencies.

## Before merging a component

1. Check the naming and state table above; choose only props that have meaning for the component.
2. Keep default styling correct without app-specific repair CSS. Test the default and customization paths, including relevant disabled and keyboard states.
3. Verify the ref, className, style, id, ARIA and data attribute targets. Use named prop types and the shared utilities rather than duplicating state or ref logic.
4. Add or update the docs entry, copyable example and API reference; verify it compiles against copied source.
5. Run pnpm format, pnpm typecheck, pnpm test and pnpm build. Regenerate the registry and verify new relative dependencies are copied by the CLI. For visible or interactive changes, verify behavior in a real browser.
6. Treat changes to this public contract as breaking changes when they affect existing consumers. Update the migration guide and all in-repository consumers; do not publish without explicit approval.

## Migration from the original API

The revised API intentionally does not keep ambiguous value callbacks as compatibility aliases. Change custom value onChange to onValueChange, boolean onChange to onCheckedChange, and Pagination onChange to onPageChange. Input/Select/Textarea/Checkbox native onChange is an event handler; use the explicit value/checked callback when passing a setter. Replace Dialog/Drawer/AlertDialog/Toast onClose with onOpenChange, usually passing the state setter. Questionnaire answers becomes value; Accordion item defaultOpen becomes a component defaultValue array. Popover triggerVariant becomes triggerProps.variant. Input native numeric size becomes htmlSize; size now uses the shared visual size scale. Review local customizations with the CLI diff command before updating copied source.

Select now targets the visible Dropdown trigger: use an HTMLButtonElement ref and button attributes instead of an HTMLSelectElement ref or native select CSS selectors. Its native onChange and onInvalid callbacks still receive events from the internal select. Read selection through value/onValueChange and validate or submit through the associated form. Select and Dropdown share the custom option menu; Select adds the form behavior.
