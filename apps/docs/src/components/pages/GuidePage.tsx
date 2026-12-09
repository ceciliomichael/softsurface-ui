import { Card } from "../../../../../packages/ui/src";
import { Code } from "../reference/ExamplePreview";
import { RadiusPreview } from "./RadiusPreview";
export function GuidePage({ page }: { page: string }) {
  return page === "installation" ? (
    <>
      <div className="eyebrow">Getting started</div>
      <h1>Installation</h1>
      <p className="lead">
        Copy editable component source and CSS Modules into your React project.
      </p>
      <h2 id="initialize">Initialize</h2>
      <Code code="npx softsurface-ui@latest init" />
      <h2 id="add-components">Add components</h2>
      <Code code="npx softsurface-ui@latest add button input switch" />
      <p className="note">
        Init integrates shared styles into a detected global stylesheet. If
        detection is inconclusive, select your stylesheet with
        <code> --css src/styles/main.css</code> using its actual path.
      </p>
      <h2 id="import-components">Import components</h2>
      <Code
        code={
          'import { Button } from "@/components/ui/components/button/Button";'
        }
      />
      <p className="note">
        If init did not integrate styles, import the shared globals.css once
        from your application entry point. It loads tokens and shared defaults.
        Customize theme variables in your application stylesheet. Existing
        global styles are preserved.
      </p>
      <h2 id="overlay-scrollbars">Overlay scrollbars</h2>
      <Code code="npx softsurface-ui@latest add overlay-scrollbars" />
      <p>
        Mount once alongside your application content in the root layout or
        entry point. Scrollbar thumbs appear on hover, support dragging and
        overlay content without reserving space.
      </p>
      <Code
        code={
          'import { OverlayScrollbars } from "@/components/ui/components/overlay-scrollbars/OverlayScrollbars";\n\n// Inside your application root:\n<OverlayScrollbars />'
        }
      />
      <p className="note">
        Keep the shared globals.css import. Touch-only devices and forced-colors
        mode retain native scrollbars. Size and color use the shared scrollbar
        tokens.
      </p>
    </>
  ) : page === "component-api" ? (
    <>
      <div className="eyebrow">Getting started</div>
      <h1>Component API</h1>
      <p className="lead">
        Learn the shared conventions once and use them across the library.
      </p>
      <h2 id="start-with-defaults">Start with defaults</h2>
      <Code
        code={
          '<Switch label="Notifications" defaultChecked />\n<Input aria-label="Search" placeholder="Search projects..." />\n<Select label="Environment" defaultValue="prod" options={[{ value: "prod", label: "Production" }]} />'
        }
      />
      <h2 id="control-values-when-needed">Control values when needed</h2>
      <Code
        code={
          'const [enabled, setEnabled] = useState(true);\nconst [query, setQuery] = useState("");\n\n<Switch label="Notifications" checked={enabled} onCheckedChange={setEnabled} />\n<Input aria-label="Search" value={query} onValueChange={setQuery} />'
        }
      />
      <div className="api-table">
        <div className="api-table-scroll">
          <table>
            <thead>
              <tr>
                <th>State</th>
                <th>Default</th>
                <th>Callback</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["value", "defaultValue", "onValueChange"],
                ["checked", "defaultChecked", "onCheckedChange"],
                ["pressed", "defaultPressed", "onPressedChange"],
                ["open", "defaultOpen", "onOpenChange"],
                ["page", "defaultPage", "onPageChange"],
              ].map(([state, initial, callback]) => (
                <tr key={state}>
                  <td>
                    <code>{state}</code>
                  </td>
                  <td>
                    <code>{initial}</code>
                  </td>
                  <td>
                    <code>{callback}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p>
        Native onChange is still a React event handler on native fields. The
        explicit callbacks receive the next value directly. Use either
        controlled or default state, not both.
      </p>
      <h2 id="customize-without-rebuilding">Customize without rebuilding</h2>
      <p>
        Check each component's Variants and customization section before
        creating a new component. Use variant for appearance, size for
        dimensions, tone for semantic color and orientation for layout. Compose
        independent options such as Tabs indicators and icon positions instead
        of duplicating the component.
      </p>
      <Code
        code={
          '<Button size="sm" variant="primary" leadingIcon={<LuPlus />} className={styles.action}>Create project</Button>\n<Popover label="Filters" triggerProps={{ size: "sm", leadingIcon: <LuSearch /> }}>Filter content</Popover>'
        }
      />
      <p>
        Icons are optional and caller-owned. Use sizes sm, md and lg for
        standard controls. Native attributes and refs target the documented
        control or container; each component page identifies it. Edit shared CSS
        variables or local CSS Modules for other styling.
      </p>
      <h2 id="forms">Forms</h2>
      <p>
        Native fields support browser form submission and validation. Named
        Switch, Dropdown and date/time pickers submit via hidden inputs and
        support uncontrolled form reset; use Checkbox or Select for native
        required validation. NumberInput provides native onChange for typing and
        onValueChange for both typing and step buttons. RangeSlider uses two
        native range controls with a numeric tuple, and submits separate Min and
        Max values. Dropdown prevents option clicks from activating a
        surrounding label.
      </p>
      <h2 id="migration">Migration</h2>
      <p>
        Replace value callbacks named onChange with onValueChange, boolean
        callbacks with onCheckedChange, overlay onClose with onOpenChange, and
        pagination onChange with onPageChange. Questionnaire answers becomes
        value. Accordion starts with defaultValue containing expanded IDs. Input
        size is now visual; use htmlSize for the native character count. Popover
        triggerVariant becomes triggerProps.variant.
      </p>
    </>
  ) : page === "theming" ? (
    <>
      <div className="eyebrow">Foundations</div>
      <h1>Theming</h1>
      <p className="lead">
        Neutral light and near-black dark surfaces, controlled by CSS custom
        properties.
      </p>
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
  ) : page === "elevation" ? (
    <>
      <div className="eyebrow">Foundations</div>
      <h1>Elevation</h1>
      <p className="lead">
        Four levels establish hierarchy without heavy outlines.
      </p>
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
  ) : page === "markdown-guide" ? (
    <>
      <div className="eyebrow">Content / Syntax</div>
      <h1>Markdown syntax</h1>
      <p className="lead">
        Render rich documents with native SoftSurface components, standard
        Markdown and optional extensions.
      </p>
      <a
        className="hero-link"
        style={{ width: "fit-content" }}
        href="#markdown-playground"
      >
        Open Markdown Playground
      </a>
      <h2 id="standard-markdown">Standard Markdown</h2>
      <p>
        CommonMark supports headings, paragraphs, emphasis, links, images, lists
        and quotes. GFM adds tables, task lists, strikethrough and footnotes.
      </p>
      <Code
        language="markdown"
        code={
          "# Project notes\n\n**Ready** and *in review*.\n\n- [x] Setup\n- [ ] Review\n\n> [!TIP]\n> Edit the source to see the result."
        }
      />
      <h2 id="source-whitespace">Source-preserving rendering</h2>
      <p>
        For live editors, enable preserveWhitespace. Ordinary source line breaks
        remain visible, each authored blank line adds one line-height, and
        explicit quote markers determine nesting. Code, math and diagram syntax
        retain their original content. Standard Markdown remains the default.
      </p>
      <Code
        language="tsx"
        code={"<Markdown content={source} preserveWhitespace />"}
      />
      <h2 id="code-and-math">Code and math</h2>
      <p>
        Use fenced code with a language, optional filename, lineNumbers and
        highlighted line ranges. Inline math uses dollar signs; display math
        uses double dollar delimiters. A diagram fence uses the native diagram
        engine.
      </p>
      <Code
        language="markdown"
        code={
          '```tsx filename="App.tsx" lineNumbers {2}\nexport function App() {\n  return <Button>Save</Button>;\n}\n```'
        }
      />
      <h2 id="directives">Directives</h2>
      <p>
        One colon creates inline directives, two create leaf directives, and
        three or more create containers. Nested containers require fewer colons
        than their enclosing container.
      </p>
      <Code
        language="markdown"
        code={
          "::toc\n\n:badge[Stable]{tone=success}\n\n:::details[Advanced settings]\nUse :kbd[Ctrl+K] to search.\n:::"
        }
      />
      <h2 id="reference">Reference</h2>
      <p>
        <a href="#markdown">Markdown component API</a> ·{" "}
        <a href="#code-block">CodeBlock API</a> ·{" "}
        <a href="https://github.com/ceciliomichael/softsurface-ui/blob/main/docs/MARKDOWN.md">
          Complete Markdown grammar on GitHub
        </a>
      </p>
    </>
  ) : page === "diagram-guide" ? (
    <>
      <div className="eyebrow">Diagrams / Syntax</div>
      <h1>Diagram syntax</h1>
      <p className="lead">
        Native React and SVG rendering, without an external diagram engine. The
        supported grammar is a documented subset, not complete Mermaid
        compatibility.
      </p>
      <a
        className="hero-link"
        style={{ width: "fit-content" }}
        href="#diagram-playground"
      >
        Open Diagram Playground
      </a>
      <h2 id="viewer">Viewer controls</h2>
      <p>
        Expand any diagram into a full-viewport viewer with a stationary toolbar
        and a centered, fitted canvas. Drag with a mouse or touch, hold Space
        and drag, or focus the canvas and use the arrow keys to move freely in
        every direction. Pinch with two fingers on touchscreens to zoom around
        the moving midpoint. Control + scroll zooms around the pointer. Fit and
        center restores the fitted scale and centers the canvas. Closing the
        expanded viewer preserves the inline zoom and pan.
      </p>
      <h2 id="families">Diagram families</h2>
      <p>
        Flowcharts, class diagrams, state diagrams, activity diagrams,
        deployment diagrams, use cases, sequence diagrams, ER diagrams, and
        mindmaps, plus data flow diagrams. Connected diagrams reserve measured
        label space before routing, including clearance near arrowheads and
        bends. UML labels remain close and parallel to connectors, while ER
        relationship cards and flowchart-style badges retain their appearance.
        Choose a preset in the playground to explore each grammar. For Gantt,
        pie and XY charts, see the <a href="#chart-guide">chart syntax guide</a>
        .
      </p>
      <h2 id="flowcharts">Flowcharts</h2>
      <Code
        language="text"
        code={
          "flowchart TD\n  A[Start] --> B{Valid?}\n  B -->|Yes| C[Save]\n  B -->|No| D[Error]"
        }
      />
      <h2 id="activity">Activity diagrams</h2>
      <p>
        Use native UML activity syntax for workflows. Start and stop mark
        initial and final nodes; actions, if/else/endif guards, fork/fork
        again/end fork, object nodes, notes and named vertical swimlanes
        describe the flow. Branches that stop do not continue to a merge. Use
        while/endwhile for pre-test loops and repeat/repeat while for post-test
        loops. Optional guard labels default to Yes and No.
      </p>
      <Code
        language="text"
        code={
          "activityDiagram\n|Customer|\nstart\n:Submit order;\n|Order service|\nif (Accepted?) then (yes)\n  :Reserve inventory;\nelse (no)\n  :Request update;\nendif\nfork\n  :Notify customer;\nfork again\n  :Record outcome;\nend fork\nstop"
        }
      />
      <Code
        language="text"
        code={
          "activityDiagram\nstart\nwhile (More orders?) is (yes)\n  :Process order;\nendwhile (no)\nrepeat\n  :Send confirmation;\nrepeat while (Retry needed?) is (yes) not (no)\nstop"
        }
      />
      <h2 id="deployment">Deployment diagrams</h2>
      <p>
        Describe physical devices, generic nodes, nested execution environments
        and deployed artifacts. Solid communication links carry optional
        protocol labels; dashed dependencies can describe deployment
        relationships.
      </p>
      <Code
        language="text"
        code={
          'deploymentDiagram\ndirection LR\ndevice Client as "Client device"\ndevice Server as "Application server" {\n  environment Runtime as "Node.js" {\n    artifact API as "Order API"\n  }\n}\nClient --- Server : HTTPS'
        }
      />
      <h2 id="use-cases">Use cases</h2>
      <p>
        Human actors appear on the left and explicitly classified systems on the
        right. Associations are solid and unmarked; include and extend
        dependencies are straight dashed arrows. Their labels follow the line,
        with measured space reserved between the use cases and clearance around
        the arrowhead.
      </p>
      <Code
        language="text"
        code={
          'usecase\nactor Customer\nactor Gateway <<system>>\nsystemBoundary "Payments"\n  A("Authorize")\n  B("Validate")\nend\nCustomer --- A\nGateway --- B\nA ..> B : <<include>>'
        }
      />
      <h2 id="data-flow">Data flow diagrams</h2>
      <p>
        Model information moving between external entities, numbered processes
        and data stores using Gane–Sarson notation. Label every directional data
        flow. Level 0 is the context diagram; Level 1 shows major processes and
        stores, and Level 2 decomposes a process further. All presets use
        horizontal layout (LR); specify TB for vertical layout. On mobile,
        spread or pinch two fingers to zoom the canvas.
      </p>
      <Code
        language="text"
        code={
          'dataFlowDiagram LR\nlevel 1\nexternal Customer "Customer"\nprocess P1 "1.0" "Process order"\nstore D1 "Orders"\nCustomer --> P1 : Order details\nP1 --> Customer : Confirmation\nP1 --> D1 : Order record'
        }
      />
      <h2 id="reference">Reference</h2>
      <p>
        <a href="#diagram">Diagram component API</a> ·{" "}
        <a href="https://github.com/ceciliomichael/softsurface-ui/blob/main/docs/DIAGRAM.md">
          Complete native grammar on GitHub
        </a>
      </p>
    </>
  ) : page === "chart-guide" ? (
    <>
      <div className="eyebrow">Charts / Syntax</div>
      <h1>Chart syntax</h1>
      <p className="lead">
        Fifteen native chart types with customizable colors, shared viewer
        controls and no external chart engine.
      </p>
      <a
        className="hero-link"
        style={{ width: "fit-content" }}
        href="#chart-playground"
      >
        Open Chart Playground
      </a>
      <h2 id="xy">XY chart</h2>
      <p>Set a palette or name and color each bar or line series.</p>
      <Code
        language="text"
        code={
          'xychart\n    x-axis [Jan, Feb, Mar]\n    bar "Revenue" [30, 52, 45] color:#527DAD\n    line "Target" [40, 45, 60] color:#4F947B'
        }
      />
      <h2 id="pie">Pie chart</h2>
      <Code
        language="text"
        code={
          'pie\n    "Complete" : 42 color:#4F947B\n    "Active" : 28 color:#527DAD\n    "Planned" : 30 color:#B48746'
        }
      />
      <h2 id="gantt">Gantt chart</h2>
      <Code
        language="text"
        code={
          'gantt\n    sectionColor "Development": #4F947B\n    statusColor milestone: #9B79B6\n    section Development\n    Build :active, build, 2026-12-01, 7d, color:#527DAD'
        }
      />
      <p>
        Task colors override section colors, then status colors. Use opaque
        hexadecimal colors (#RGB or #RRGGBB); XY and pie charts also accept{" "}
        <code>palette [#527DAD, #4F947B]</code>. Legends match the marks.
      </p>
      <h2 id="reference">Components</h2>
      <p>
        <a href="#xy-chart">XY Chart</a> · <a href="#pie-chart">Pie Chart</a> ·{" "}
        <a href="#gantt-chart">Gantt Chart</a>
      </p>
      <h2 id="extended-charts">Additional charts</h2>
      <p>
        Use a chart header followed by a JSON object with a data field, optional
        title and palette. All charts also accept typed React data. Edit colors
        with the built-in ColorPicker in the playground.
      </p>
      <Code
        language="text"
        code={
          'areaChart\n{"title":"Revenue","data":{"labels":["Jan","Feb","Mar"],"series":[{"name":"Sales","values":[30,52,45],"color":"#527DAD"}]}}'
        }
      />
      <p>
        {[
          "area",
          "donut",
          "scatter",
          "radar",
          "histogram",
          "heatmap",
          "box-plot",
          "funnel",
          "waterfall",
          "treemap",
          "bubble",
          "gauge",
        ].map((name, index) => (
          <span key={name}>
            {index > 0 ? " · " : ""}
            <a href={"#" + name + "-chart"}>{name + " chart"}</a>
          </span>
        ))}
      </p>
      <p>
        <a href="#color-picker">ColorPicker component</a> ·{" "}
        <a href="https://github.com/ceciliomichael/softsurface-ui/blob/main/docs/CHARTS.md">
          Full chart syntax and data shapes
        </a>
      </p>
    </>
  ) : null;
}
