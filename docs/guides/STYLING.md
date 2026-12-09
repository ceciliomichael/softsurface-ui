# Styling

Create calm, consistent interfaces using shared tokens, CSS Modules and the visual options provided by each component.

## Surfaces

Use flat surfaces for reading and tables, recessed surfaces for fields, raised surfaces for cards and floating surfaces for menus. Keep elevation subtle. See [Elevation](/docs/elevation) for examples.

## Component variants

Prefer the existing visual variants before writing custom CSS.

```tsx
<Card variant="outline" background="secondary">
  <Button variant="primary">Save changes</Button>
  <Button variant="ghost">Cancel</Button>
</Card>
```

Card background is independent of its variant. Other components document their own variants and sizes.

## Spacing and shape

| Element | Default |
| --- | --- |
| Standard controls | 8px radius |
| Cards and panels | 14px radius |
| Small, medium, large single-line controls | 30px, 36px, 44px |

Use consistent gaps, align related controls and avoid unnecessary nested containers. Keep typography and interaction dimensions stable.

## Color and interaction

Use neutral surfaces and controls. Reserve semantic colors for meaningful states, charts and links. Provide a subtle, visible keyboard focus treatment without changing borders or elevation. Preserve system focus outlines in forced-colors mode.

## Customize your application

Load the shared stylesheet once. Override theme variables in application-owned CSS, or use CSS Modules and supported component props.

```css
:root {
  --ss-card-radius: 14px;
  --ss-control-radius: 8px;
}
```

See [Theming](/docs/theming) for palette and radius customization. The [complete design reference](/docs/reference/design.md) records the detailed library rules.
