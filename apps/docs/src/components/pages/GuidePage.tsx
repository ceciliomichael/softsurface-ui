import { Card } from "../../../../../packages/ui/src";
import { Code } from "../reference/ExamplePreview";
import { RadiusPreview } from "./RadiusPreview";

export function GuidePage({ page }: { page: string }) {
  return page === "theming" ? (
    <>
      <div className="swatches">
        {["bg", "panel", "panel-2", "text", "muted", "accent"].map((name) => (
          <Card key={name}>
            <div
              style={{ background: "var(--ss-" + name + ")" }}
              className="swatch"
            />
            <code>--ss-{name}</code>
          </Card>
        ))}
      </div>
      <h2 id="switch-themes">Switch themes</h2>
      <Code
        code={
          'document.documentElement.dataset.theme = "dark";\n// Use "light" for light mode.'
        }
      />
      <h2 id="customize-your-brand">Customize your brand</h2>
      <Code
        code={
          ":root {\n  --ss-accent: #2458b7;\n  --ss-card-radius: 14px;\n  --ss-control-radius: 8px;\n}"
        }
      />
      <h2 id="stroke-weight">Stroke weight</h2>
      <p>
        Built-in line icons, tab indicators and diagram connector strokes share
        a 1.5px default. Override the token on a parent to adjust these visual
        details without changing structural borders, control dimensions or
        keyboard focus outlines.
      </p>
      <Code code={":root {\n  --ss-stroke-width: 1.5px;\n}"} />
      <h2 id="corner-radius">Corner radius</h2>
      <p>
        Change the radius tokens globally or scope them to a parent element. The
        preview uses real components and changes only its own subtree. Existing
        default radii stay unchanged unless you override a token.
      </p>
      <RadiusPreview />
      <p>
        Use native style overrides for a component's documented DOM target, or
        CSS variables for nested surfaces such as menus, tab items, checkbox
        marks and progress tracks.
      </p>
      <Code
        code={
          "<Button style={{ borderRadius: 20 }}>Save</Button>\n<Card style={{ borderRadius: 0 }}>Square surface</Card>"
        }
      />
      <p>
        Control, card, group, menu and small radii cover the main surfaces.
        Detail and inline radii cover compact content; checkbox, tab, drawer,
        progress, segment and track tokens allow specific geometry. Circular
        radio indicators, switch thumbs and slider thumbs retain their
        functional shapes. Drawer radius defaults to zero and applies to exposed
        corners.
      </p>
    </>
  ) : (
    <>
      <div className="elevation-grid">
        {[
          ["Flat", "--ss-bg", "none"],
          ["Recessed", "--ss-input", "--ss-field-shadow"],
          ["Raised", "--ss-panel", "--ss-panel-shadow"],
          ["Floating", "--ss-panel", "--ss-floating-shadow"],
        ].map(([name, bg, shadow]) => (
          <div key={name}>
            <div
              className="elevation-sample"
              style={{
                background: "var(" + bg + ")",
                boxShadow: shadow === "none" ? "none" : "var(" + shadow + ")",
              }}
            >
              {name}
            </div>
            <code>{shadow}</code>
          </div>
        ))}
      </div>
    </>
  );
}
