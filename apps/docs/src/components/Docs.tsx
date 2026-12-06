"use client";
import { useEffect, useState } from "react";
import { Tabs, IconButton, Input, Card, CodeBlock } from "../../../../packages/ui/src";
import {
  LuSun,
  LuMoon,
  LuMenu,
  LuLayers,
  LuArrowRight,
  LuSearch,
} from "react-icons/lu";
import { examples, Example } from "./examples";
import { foundations, groups } from "./navigation";
import { customizationTargets, additionalApi } from "./apiConventions";
import { FontSelector } from "./FontSelector";
import { actionCustomizations } from "./examples/actionCustomizations";
import { fieldCustomizations } from "./examples/fieldCustomizations";
import { displayCustomizations } from "./examples/displayCustomizations";
import { overlayCustomizations } from "./examples/overlayCustomizations";
import { markdownCustomizations } from "./examples/markdownCustomizations";
import { markdownSourcePaths } from "./examples/markdown";
import { diagramSourcePaths } from "./examples/diagram";
import { diagramCustomizations } from "./examples/diagramCustomizations";
const componentSourcePaths = {...markdownSourcePaths,...diagramSourcePaths};
const customizations = {
  ...actionCustomizations,
  ...fieldCustomizations,
  ...displayCustomizations,
  ...overlayCustomizations,
  ...markdownCustomizations,
  ...diagramCustomizations,
};
function Code({ code }: { code: string }) {
  return <CodeBlock code={code} language={code.trimStart().startsWith("npx ") || code.trimStart().startsWith("npm ") || code.trimStart().startsWith("pnpm ") ? "bash" : "tsx"} showHeader={false} className="doc-code"/>;
}
function makeUsage(item: (typeof examples)[number], customization = false) {
  let code = item.code;
  let setup = "";
  if (
    ["dialog", "drawer", "alert-dialog", "popover", "toast"].includes(
      item.id,
    ) &&
    code.includes("open={open}")
  ) {
    setup = "  const [open, setOpen] = useState(false);\n";
    if (item.id !== "popover") {
      code =
        "<Button onClick={() => setOpen(true)}>Open example</Button>\n" + code;
    }
    code = code
      .replaceAll("onClick={save}", "onClick={() => setOpen(false)}")
      .replaceAll(
        "onConfirm={deleteProject}",
        "onConfirm={() => setOpen(false)}",
      );
  }
  if (item.id === "dropdown-menu" && !customization) {
    setup = '  const [action, setAction] = useState("");\n';
    code = code
      .replaceAll(
        "onSelect: editProject",
        'onSelect: () => setAction("Edit selected")',
      )
      .replaceAll(
        "onSelect: deleteProject",
        'onSelect: () => setAction("Delete selected")',
      );
    code += '\n<p role="status">{action}</p>';
  }
  if (item.id === "empty-state" && !customization) {
    setup = "  const [created, setCreated] = useState(false);\n";
    code = code.replace(
      "onClick={createProject}",
      "onClick={() => setCreated(true)}",
    );
    code += '\n{created && <p role="status">Project created.</p>}';
  }
  const symbols = new Map(
    examples.map((example) => [example.name.replaceAll(" ", ""), example.id]),
  );
  for (const symbol of Object.keys(componentSourcePaths)) {
    symbols.set(symbol, symbol.replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2").replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase());
  }
  const componentNames = new Set(
    Array.from(
      code.matchAll(/<([A-Z][A-Za-z0-9]*)\b/g),
      (match) => match[1],
    ).filter((symbol) => symbols.has(symbol)),
  );
  const iconNames = [
    ...new Set(
      Array.from(
        code.matchAll(/<(Lu[A-Z][A-Za-z0-9]*)\b/g),
        (match) => match[1],
      ),
    ),
  ];
  const imports = [...componentNames].map((symbol) => {
    if (Object.hasOwn(componentSourcePaths, symbol)) {
      return 'import { ' + symbol + ' } from "./components/ui/components/' + componentSourcePaths[symbol] + '";';
    }
    const name = symbol.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
    const folder =
      symbol === "IconButton"
        ? "button"
        : symbol === "Textarea"
          ? "input"
          : name;
    const file =
      symbol === "IconButton"
        ? "Button"
        : symbol === "Textarea"
          ? "Input"
          : symbol;
    return (
      "import { " +
      symbol +
      ' } from "./components/ui/components/' +
      folder +
      "/" +
      file +
      '";'
    );
  });
  if(code.includes("createTextMetrics(")) {
    imports.push('import { createTextMetrics } from "./components/ui/components/diagram/layout/textMetrics";');
  }
  if (iconNames.length > 0)
    imports.push(
      "import { " + iconNames.join(", ") + ' } from "react-icons/lu";',
    );
  if (setup) imports.unshift('import { useState } from "react";');
  return {
    code:
      '"use client";\n\n' +
      imports.join("\n") +
      "\n\nexport default function Example() {\n" +
      setup +
      "  return (\n    <>\n" +
      code
        .split("\n")
        .map((line) => "      " + line)
        .join("\n") +
      "\n    </>\n  );\n}",
    ids: [...componentNames].map((symbol) => symbols.get(symbol)).join(" "),
    hasIcons: iconNames.length > 0,
  };
}
export default function Docs() {
  const [page, setPage] = useState("introduction");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const update = () => {
      const id = location.hash.slice(1);
      if (id && ![...foundations, ...examples].some(e => e.id === id) && document.getElementById(id)) return;
      setPage(
        [...foundations, ...examples].some((e) => e.id === id)
          ? id
          : "introduction",
      );
      setTab("preview");
    };
    update();
    window.addEventListener("hashchange", update);
    const saved = localStorage.getItem("softsurface-theme");
    if (saved === "dark") {
      setTheme("dark");
      document.documentElement.dataset.theme = "dark";
    }
    return () => window.removeEventListener("hashchange", update);
  }, []);
  function toggle() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("softsurface-theme", next);
  }
  const item = examples.find((e) => e.id === page);
  const usage = item ? makeUsage(item) : null;
  const customization = item ? customizations[item.id] : undefined;
  const CustomizationPreview = customization?.Preview;
  const customizationUsage =
    item && customization
      ? makeUsage({ ...item, code: customization.code }, true)
      : null;
  const installIds = [
    ...new Set(
      [
        ...(usage?.ids ?? "").split(" "),
        ...(customizationUsage?.ids ?? "").split(" "),
      ].filter(Boolean),
    ),
  ].join(" ");
  const matches = (name: string) =>
    name.toLowerCase().includes(query.trim().toLowerCase());
  const link = (id: string, name: string) => (
    <a
      key={id}
      href={"#" + id}
      aria-current={page === id ? "page" : undefined}
      onClick={() => {
        setMobile(false);
        setPage(id);
        setTab("preview");
        window.scrollTo(0, 0);
      }}
    >
      {name}
    </a>
  );
  return (
    <>
      <header className="topbar">
        <div className="brand">
          <IconButton
            label="Toggle navigation"
            className="mobile-toggle"
            variant="ghost"
            onClick={() => setMobile(!mobile)}
          >
            <LuMenu />
          </IconButton>
          <a href="#introduction">
            <LuLayers size={22} />
            <strong>Soft Surface</strong>
          </a>
          <span className="version">v0.1.0</span>
        </div>
        <div className="top-actions">
          <FontSelector />
          <IconButton
            label="Toggle color theme"
            variant="ghost"
            onClick={toggle}
          >
            {theme === "light" ? <LuMoon /> : <LuSun />}
          </IconButton>
        </div>
      </header>
      <div className="layout">
        <aside className={"sidebar " + (mobile ? "open" : "")}>
          <Input
            aria-label="Find component"
            placeholder="Search components..."
            leadingIcon={<LuSearch />}
            value={query}
            onValueChange={setQuery}
          />
          <nav aria-label="Documentation">
            {foundations.some((e) => matches(e.name)) && (
              <h3>Getting started</h3>
            )}
            {foundations
              .filter((e) => matches(e.name))
              .map((e) => link(e.id, e.name))}
            {groups.map((group) => {
              const entries = examples.filter(
                (e) => e.group === group && matches(e.name),
              );
              return (
                entries.length > 0 && (
                  <div key={group}>
                    <h3>{group}</h3>
                    {entries.map((e) => link(e.id, e.name))}
                  </div>
                )
              );
            })}
            {![...foundations, ...examples].some((e) => matches(e.name)) && (
              <p className="search-empty" role="status">
                No matching components.
              </p>
            )}
          </nav>
        </aside>
        <main className="content" id="main-content">
          {item ? (
            <>
              <div className="eyebrow">Components / {item.group}</div>
              <h1>{item.name}</h1>
              <p className="lead">{item.description}</p>
              <Tabs
                label="Example view"
                value={tab}
                onValueChange={(value) =>
                  setTab(value === "code" ? "code" : "preview")
                }
                items={[
                  {
                    value: "preview",
                    label: "Preview",
                    content: (
                      <div className="preview">
                        {tab === "preview" && (
                          <Example key={item.id} id={item.id} />
                        )}
                      </div>
                    ),
                  },
                  {
                    value: "code",
                    label: "Code",
                    content: (
                      <div className="preview">
                        <Code code={usage?.code ?? ""} />
                      </div>
                    ),
                  },
                ]}
              />
              <h2>Installation</h2>
              <Code
                code={
                  "npx softsurface-ui@latest add " + (installIds || item.id)
                }
              />
              {item.group === "Markdown" && (
                <p className="note">The existing CLI prints the rendering dependency installation commands after copying the selected source. No separate UI package is required. Media examples use local demonstration assets; replace their paths with your own files.</p>
              )}
              {item.group === "Diagram" && <p className="note">Native React and SVG diagram source. No Mermaid, layout engine or additional rendering dependency is required. Only the documented diagram syntax subset is supported.</p>}
              {(usage?.hasIcons || customizationUsage?.hasIcons) && (
                <p className="note">
                  This example uses optional icons from <code>react-icons</code>
                  . Install them with <code>npm install react-icons</code>, or
                  substitute your own SVGs.
                </p>
              )}
              <h2>Usage</h2>
              <p>
                Save this example in a component file under <code>src</code>.
                Ensure the shared global stylesheet is loaded once.
              </p>
              <Code code={usage?.code ?? ""} />
              {CustomizationPreview && customization && (
                <>
                  <h2>Variants and customization</h2>
                  {customization.note && <p>{customization.note}</p>}
                  <div className="customization-preview" key={item.id}>
                    <CustomizationPreview />
                  </div>
                  <Code code={customizationUsage?.code ?? ""} />
                </>
              )}
              <h2>API reference</h2>
              <p>
                {item.id.endsWith("-playground") ? "Playground uses " : "Exported type: "}<code>{item.id === "markdown-playground" ? "MarkdownProps" : item.id === "diagram-playground" ? "DiagramProps" : item.name.replaceAll(" ", "") + "Props"}</code>
                . Every component supports <code>className</code>,{" "}
                <code>style</code>, <code>ref</code>, <code>id</code>, and
                native ARIA/data attributes on its documented target:{" "}
                {customizationTargets[item.id] ?? "outer container"}. See{" "}
                <a href="#component-api">component API conventions</a>.
              </p>
              <div className="api-table">
                <div className="api-table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Property</th>
                        <th>Type</th>
                        <th>Default</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ...new Map(
                          [
                            ...item.api,
                            ...(additionalApi[item.id] ?? []),
                            ...(customization?.api ?? []),
                          ].map((row) => [row[0], row]),
                        ).values(),
                      ].map(([prop, type, def]) => (
                        <tr key={prop}>
                          <td>
                            <code>{prop}</code>
                          </td>
                          <td>{type}</td>
                          <td>{def}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : page === "installation" ? (
            <>
              <div className="eyebrow">Getting started</div>
              <h1>Installation</h1>
              <p className="lead">
                Copy editable component source and CSS Modules into your React
                project.
              </p>
              <h2>Initialize</h2>
              <Code code="npx softsurface-ui@latest init" />
              <h2>Add components</h2>
              <Code code="npx softsurface-ui@latest add button input switch" />
              <p className="note">
                Init integrates shared styles into a detected global stylesheet.
                If detection is inconclusive, select your stylesheet with
                <code> --css src/styles/main.css</code> using its actual path.
              </p>
              <h2>Import components</h2>
              <Code
                code={
                  'import { Button } from "@/components/ui/components/button/Button";'
                }
              />
              <p className="note">
                If init did not integrate styles, import the shared globals.css
                once from your application entry point. It loads tokens and
                shared defaults. Customize theme variables in your application
                stylesheet. Existing global styles are preserved.
              </p>
            </>
          ) : page === "component-api" ? (
            <>
              <div className="eyebrow">Getting started</div>
              <h1>Component API</h1>
              <p className="lead">
                Learn the shared conventions once and use them across the
                library.
              </p>
              <h2>Start with defaults</h2>
              <Code
                code={
                  '<Switch label="Notifications" defaultChecked />\n<Input aria-label="Search" placeholder="Search projects..." />\n<Select label="Environment" defaultValue="prod" options={[{ value: "prod", label: "Production" }]} />'
                }
              />
              <h2>Control values when needed</h2>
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
                Native onChange is still a React event handler on native fields.
                The explicit callbacks receive the next value directly. Use
                either controlled or default state, not both.
              </p>
              <h2>Customize without rebuilding</h2>
              <p>
                Check each component's Variants and customization section before
                creating a new component. Use variant for appearance, size for
                dimensions, tone for semantic color and orientation for layout.
                Compose independent options such as Tabs indicators and icon
                positions instead of duplicating the component.
              </p>
              <Code
                code={
                  '<Button size="sm" variant="primary" leadingIcon={<LuPlus />} className={styles.action}>Create project</Button>\n<Popover label="Filters" triggerProps={{ size: "sm", leadingIcon: <LuSearch /> }}>Filter content</Popover>'
                }
              />
              <p>
                Icons are optional and caller-owned. Use sizes sm, md and lg for
                standard controls. Native attributes and refs target the
                documented control or container; each component page identifies
                it. Edit shared CSS variables or local CSS Modules for other
                styling.
              </p>
              <h2>Forms</h2>
              <p>
                Native fields support browser form submission and validation.
                Named Switch, Dropdown and date/time pickers submit via hidden
                inputs and support uncontrolled form reset; use Checkbox or
                Select for native required validation. NumberInput provides
                native onChange for typing and onValueChange for both typing and
                step buttons. RangeSlider uses two native range controls with a
                numeric tuple, and submits separate Min and Max values. Dropdown
                prevents option clicks from activating a surrounding label.
              </p>
              <h2>Migration</h2>
              <p>
                Replace value callbacks named onChange with onValueChange,
                boolean callbacks with onCheckedChange, overlay onClose with
                onOpenChange, and pagination onChange with onPageChange.
                Questionnaire answers becomes value. Accordion starts with
                defaultValue containing expanded IDs. Input size is now visual;
                use htmlSize for the native character count. Popover
                triggerVariant becomes triggerProps.variant.
              </p>
            </>
          ) : page === "theming" ? (
            <>
              <div className="eyebrow">Foundations</div>
              <h1>Theming</h1>
              <p className="lead">
                Neutral light and near-black dark surfaces, controlled by CSS
                custom properties.
              </p>
              <div className="swatches">
                {["bg", "panel", "panel-2", "text", "muted", "accent"].map(
                  (name) => (
                    <Card key={name}>
                      <div
                        style={{ background: "var(--ss-" + name + ")" }}
                        className="swatch"
                      />
                      <code>--ss-{name}</code>
                    </Card>
                  ),
                )}
              </div>
              <h2>Switch themes</h2>
              <Code
                code={
                  'document.documentElement.dataset.theme = "dark";\n// Use "light" for light mode.'
                }
              />
              <h2>Customize your brand</h2>
              <Code
                code={
                  ":root {\n  --ss-accent: #2458b7;\n  --ss-card-radius: 14px;\n  --ss-control-radius: 8px;\n}"
                }
              />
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
                        boxShadow:
                          shadow === "none" ? "none" : "var(" + shadow + ")",
                      }}
                    >
                      {name}
                    </div>
                    <code>{shadow}</code>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="eyebrow">React component library</div>
              <h1>A foundation for refined interfaces.</h1>
              <p className="lead">
                Build consistent applications with accessible React components,
                soft elevation and adaptable light and dark themes.
              </p>
              <div className="hero-actions">
                <a className="hero-link" href="#installation">
                  Get started <LuArrowRight />
                </a>
                <a href="#button" className="secondary-link">
                  Browse components
                </a>
              </div>
              <div className="hero-demo">
                <Example id="card" />
                <div className="hero-controls">
                  <Card>
                    <h3>Workspace settings</h3>
                    <div className="example-stack">
                      <Example id="dropdown" />
                      <Example id="switch" />
                      <Example id="button" />
                    </div>
                  </Card>
                </div>
              </div>
              <h2>Built for your next project</h2>
              <div className="feature-grid">
                {[
                  [
                    "React first",
                    "Works in Next.js and ordinary React applications.",
                  ],
                  [
                    "CSS Modules",
                    "Own the styles and customize with design tokens.",
                  ],
                  ["Two themes", "Light and near-black dark mode, by design."],
                ].map(([name, desc]) => (
                  <Card key={name}>
                    <h3>{name}</h3>
                    <p>{desc}</p>
                  </Card>
                ))}
              </div>
              <h2>
                Components{" "}
                <span className="component-count">{examples.length}</span>
              </h2>
              <div className="component-grid">
                {examples.map((e) => (
                  <a key={e.id} href={"#" + e.id}>
                    <Card>
                      <h3>
                        {e.name} <LuArrowRight size={14} />
                      </h3>
                      <small>{e.group}</small>
                    </Card>
                  </a>
                ))}
              </div>
            </>
          )}
        </main>
      </div>
    </>
  );
}
