"use client";
import { useEffect, useState } from "react";
import { Tabs, IconButton, Input, Card } from "../../../../packages/ui/src";
import {
  LuSun,
  LuMoon,
  LuCopy,
  LuCheck,
  LuMenu,
  LuLayers,
  LuArrowRight,
  LuSearch,
} from "react-icons/lu";
import { examples, Example } from "./examples";
import { foundations, groups } from "./navigation";
function Code({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="code">
      <IconButton
        label={copied ? "Copied" : "Copy code"}
        variant="ghost"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
          } catch {
            setCopied(false);
          }
        }}
      >
        {copied ? <LuCheck /> : <LuCopy />}
      </IconButton>
      <pre>{code}</pre>
    </div>
  );
}
function makeUsage(name: string, code: string) {
  const componentNames = new Set([name.replaceAll(" ", "")]);
  if (/<Button\b/.test(code)) componentNames.add("Button");
  if (/<Input\b/.test(code)) componentNames.add("Input");
  const iconNames = [
    ...new Set(
      Array.from(
        code.matchAll(/<(Lu[A-Z][A-Za-z0-9]*)\b/g),
        (match) => match[1],
      ),
    ),
  ];
  const imports = [...componentNames].map((symbol) => {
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
      ' } from "@/components/ui/components/' +
      folder +
      "/" +
      file +
      '";'
    );
  });
  if (iconNames.length > 0)
    imports.push(
      "import { " + iconNames.join(", ") + ' } from "react-icons/lu";',
    );
  return imports.join("\n") + "\n\n" + code;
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
  const usage = item ? makeUsage(item.name, item.code) : "";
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
            onChange={(e) => setQuery(e.target.value)}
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
                onChange={(value) =>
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
                        <Code code={usage} />
                      </div>
                    ),
                  },
                ]}
              />
              <h2>Installation</h2>
              <Code code={"npx softsurface@latest add " + item.id} />
              <h2>Usage</h2>
              <Code code={usage} />
              <h2>API reference</h2>
              <div className="api-table">
                <table>
                  <thead>
                    <tr>
                      <th>Property</th>
                      <th>Type</th>
                      <th>Default</th>
                    </tr>
                  </thead>
                  <tbody>
                    {item.api.map(([prop, type, def]) => (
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
              <Code code="npx softsurface@latest init" />
              <h2>Add components</h2>
              <Code code="npx softsurface@latest add button input switch" />
              <h2>Import styles and components</h2>
              <Code
                code={
                  'import "@/components/ui/styles/tokens.css";\nimport { Button } from "@/components/ui/components/button/Button";'
                }
              />
              <p className="note">
                Import tokens once. Adjust the import paths to your project. The
                CLI is not published yet. Edit the copied TSX and CSS Modules
                directly.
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
