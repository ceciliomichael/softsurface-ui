# Component API

Use a consistent set of properties and events across the library. Each component page lists its own supported API.

## Composition

Components are copied into your project. Import them from their local source and compose them using ordinary React children.

```tsx
import { Button } from "./components/ui/components/button/Button";

<Button variant="primary" onClick={saveProject}>
  Save project
</Button>
```

Native attributes such as `id`, `className`, `style` and `aria-label` reach the documented DOM target. Check the component reference before using a property.

## Appearance

| Property | Purpose | Typical values |
| --- | --- | --- |
| `variant` | Visual treatment | primary, secondary, outline, ghost |
| `size` | Control dimensions | sm, md, lg |
| `tone` | Semantic color | neutral, success, warning, danger |
| `orientation` | Layout axis | horizontal, vertical |
| `disabled` | Prevent interaction | true, false |

These are shared conventions, not properties supported by every component. See [Styling](/docs/design) and the individual component reference.

## Controlled state

Use a controlled value when the application owns the state. Otherwise use the component's default property.

```tsx
const [name, setName] = useState("");
<Input value={name} onValueChange={setName} />

// Uncontrolled:
<Input defaultValue="Project" />
```

| State | Controlled | Uncontrolled | Callback |
| --- | --- | --- | --- |
| Value | value | defaultValue | onValueChange |
| Boolean | checked | defaultChecked | onCheckedChange |
| Overlay | open | defaultOpen | onOpenChange |
| Pagination | page | defaultPage | onPageChange |

Do not combine controlled and default properties. Native inputs also expose native change events. For buttons use `onClick`; for menu actions use `onSelect`.

## Forms and accessibility

- Give controls accessible names. Associate labels with inputs using matching IDs.
- Use native form controls for submission and validation. Serialize CodeEditor and other application-owned data explicitly.
- Use decorative icons in the documented icon slots. Give icon-only actions an accessible label.
- Preserve keyboard navigation, focus feedback and forced-colors support.

## Find a component

- [Button](/docs/components/button) and [Input](/docs/components/input) for common controls.
- [Dialog](/docs/components/dialog) and [DropdownMenu](/docs/components/dropdown-menu) for overlays.
- [CodeEditor](/docs/components/code-editor), [Markdown](/docs/components/markdown) and [Diagram](/docs/components/diagram) for rich content.

Browse the [component catalog](/docs/components) for all interactive examples. The [complete engineering API reference](/docs/reference/component-api.md) contains advanced contracts and implementation details.
