"use client";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import { examples, Example } from "../examples";
import { componentEntries } from "../navigation";
import { customizationTargets, additionalApi } from "../apiConventions";
import { makeUsage, customizations } from "../reference/exampleUsage";
import { Code, ExamplePreview } from "../reference/ExamplePreview";
import { ApiReference } from "../reference/ApiReference";
import { PageContents } from "../reference/PageContents";
import s from "./DocsPages.module.css";

export function ComponentPage({ item }: { item: (typeof examples)[number] }) {
  const usage = makeUsage(item);
  const customization = customizations[item.id];
  const CustomizationPreview = customization?.Preview;
  const customizationUsage = customization
    ? makeUsage({ ...item, code: customization.code }, true)
    : null;
  const installIds = [
    ...new Set(
      [
        ...usage.ids.split(" "),
        ...(customizationUsage?.ids ?? "").split(" "),
      ].filter(Boolean),
    ),
  ].join(" ");
  const sections = [
    { id: "preview", title: "Preview" },
    { id: "installation", title: "Installation" },
    { id: "usage", title: "Usage" },
    ...(customization
      ? [{ id: "variants", title: "Variants and customization" }]
      : []),
    { id: "api-reference", title: "API reference" },
    { id: "related", title: "Related components" },
  ];
  const related = componentEntries
    .filter((entry) => entry.group === item.group && entry.id !== item.id)
    .slice(0, 4);
  const index = componentEntries.findIndex((entry) => entry.id === item.id);
  const previous = componentEntries[index - 1],
    next = componentEntries[index + 1];
  return (
    <div className={s.referenceLayout}>
      <article className={s.article}>
        <div className="eyebrow">
          <a href="#components">Components</a> / {item.group}
        </div>
        <h1>{item.name}</h1>
        <p className="lead">{item.description}</p>
        <section id="preview" aria-label="Preview">
          <ExamplePreview title={item.name} code={usage.code}>
            <Example id={item.id} />
          </ExamplePreview>
        </section>
        <section id="installation">
          <h2>Installation</h2>
          <Code
            code={"npx softsurface-ui@latest add " + (installIds || item.id)}
          />
          {item.group === "Markdown" && (
            <p className="note">
              The CLI prints the rendering dependency installation commands
              after copying the selected source. No separate UI package is
              required. Media examples use local demonstration assets; replace
              their paths with your own files.{" "}
              <a href="#markdown-guide">Markdown syntax guide</a>.
            </p>
          )}
          {item.group === "Diagram" && (
            <p className="note">
              Native React and SVG source. No Mermaid or additional rendering
              dependency required.{" "}
              <a href="#diagram-guide">Supported diagram syntax</a>.
            </p>
          )}
          {item.group === "Charts" && (
            <p className="note">
              Native charts with custom colors, matching legends and PNG
              copying. <a href="#chart-guide">Chart syntax guide</a>.
            </p>
          )}
          {(usage.hasIcons || customizationUsage?.hasIcons) && (
            <p className="note">
              Optional icons use <code>react-icons</code>. Install with{" "}
              <code>npm install react-icons</code>, or substitute your own SVGs.
            </p>
          )}
        </section>
        <section id="usage">
          <h2>Usage</h2>
          <p>
            Save the example in a component file under <code>src</code> and load
            the shared global stylesheet once. The complete source is available
            in the Code tab above.
          </p>
          <a href={"#" + item.id + "/preview"} className={s.inlineLink}>
            View preview and source <LuArrowRight />
          </a>
        </section>
        {CustomizationPreview && customization && (
          <section id="variants">
            <h2>Variants and customization</h2>
            {customization.note && <p>{customization.note}</p>}
            <div className="customization-preview">
              <CustomizationPreview />
            </div>
            <Code code={customizationUsage?.code ?? ""} />
          </section>
        )}
        <section id="api-reference">
          <h2>API reference</h2>
          <p>
            Exported type: <code>{item.name.replaceAll(" ", "")}Props</code>.
            Every component supports <code>className</code>, <code>style</code>,{" "}
            <code>ref</code>, <code>id</code> and native ARIA/data attributes on
            its documented target:{" "}
            {customizationTargets[item.id] ?? "outer container"}. See{" "}
            <a href="#component-api">component API conventions</a>.
          </p>
          <ApiReference
            rows={[
              ...new Map(
                [
                  ...item.api,
                  ...(additionalApi[item.id] ?? []),
                  ...(customization?.api ?? []),
                ].map((row) => [row[0], row]),
              ).values(),
            ]}
          />
        </section>
        <section id="related">
          <h2>Related components</h2>
          <div className={s.related}>
            {related.map((entry) => (
              <a key={entry.id} href={"#" + entry.id}>
                {entry.name}
                <LuArrowRight />
              </a>
            ))}
          </div>
        </section>
        <nav className={s.prevNext} aria-label="Adjacent components">
          {previous ? (
            <a href={"#" + previous.id}>
              <LuArrowLeft />
              <span>
                <small>Previous</small>
                {previous.name}
              </span>
            </a>
          ) : (
            <span />
          )}
          {next && (
            <a href={"#" + next.id}>
              <span>
                <small>Next</small>
                {next.name}
              </span>
              <LuArrowRight />
            </a>
          )}
        </nav>
      </article>
      <PageContents page={item.id} sections={sections} />
    </div>
  );
}
