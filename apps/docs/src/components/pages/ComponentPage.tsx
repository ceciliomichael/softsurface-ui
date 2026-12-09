"use client";
import Link from "next/link";
import { Suspense } from "react";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import { examples, Example } from "../examples";
import { componentEntries } from "../navigation";
import { customizations } from "../reference/exampleUsage";
import { Code, ExamplePreview } from "../reference/ExamplePreview";
import { ApiReference } from "../reference/ApiReference";
import { PageContents } from "../reference/PageContents";
import { DocumentActions } from "../reference/DocumentActions";
import { pathFor } from "../../content/routes";
import type { ComponentReference, DocumentResource } from "../../content/types";
import s from "./DocsPages.module.css";

export function ComponentPage({
  item,
  reference,
  resource,
  sourceVersion,
}: {
  item: (typeof examples)[number];
  reference: ComponentReference;
  resource: DocumentResource;
  sourceVersion?: string;
}) {
  const CustomizationPreview = customizations[item.id]?.Preview;
  const primary =
    reference.api.find((api) => api.typeName === reference.primaryType) ??
    reference.api[0];
  const additional = reference.api.filter((api) => api !== primary);
  const sections = [
    { id: "preview", title: "Preview" },
    { id: "installation", title: "Installation" },
    { id: "usage", title: "Usage" },
    ...(CustomizationPreview
      ? [{ id: "variants", title: "Customization" }]
      : []),
    { id: "api-reference", title: "API reference" },
    { id: "accessibility", title: "Accessibility" },
    { id: "related", title: "Related components" },
  ];
  const related = componentEntries
    .filter((entry) => entry.group === item.group && entry.id !== item.id)
    .slice(0, 4);
  const index = componentEntries.findIndex((entry) => entry.id === item.id);
  const previous = componentEntries[index - 1];
  const next = componentEntries[index + 1];
  const dependencies = Object.entries(reference.dependencies);
  const rows = primary?.props.length
    ? primary.props.map((prop) => [
        prop.name,
        prop.type,
        prop.defaultValue,
        prop.description,
      ])
    : reference.manual;
  const notes = reference.manual.filter(
    (row) =>
      row[0].includes("/") ||
      !primary?.props.some((prop) => prop.name === row[0]),
  );
  return (
    <div className={s.referenceLayout}>
      <article className={s.article}>
        <div className="eyebrow">
          <Link href="/docs/components">Components</Link> / {item.group}
        </div>
        <div className={s.pageTitle}>
          <h1>{item.name}</h1>
          <DocumentActions resource={resource} />
        </div>
        <p className="lead">{item.description}</p>
        <PageContents page={item.id} sections={sections} mobile />
        <section id="preview" aria-label="Preview">
          <ExamplePreview title={item.name} code={reference.usage}>
            <Suspense
              fallback={<p role="status">Loading interactive preview…</p>}
            >
              <Example id={item.id} />
            </Suspense>
          </ExamplePreview>
        </section>
        <section id="installation">
          <h2>Installation</h2>
          <Code
            code={
              "npx softsurface-ui@latest add " + reference.installIds.join(" ")
            }
          />
          <p className="note">
            Run in the consumer project root after{" "}
            <Link href="/docs/installation">initialization</Link>. The command
            includes the entries used by the examples below.
          </p>
          {dependencies.length > 0 && (
            <div className="api-table">
              <div
                className="api-table-scroll"
                tabIndex={0}
                aria-label="External dependencies"
              >
                <table>
                  <thead>
                    <tr>
                      <th>External dependency</th>
                      <th>Version range</th>
                      <th>Kind</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dependencies.map(([name, dependency]) => (
                      <tr key={name}>
                        <td>
                          <code>{name}</code>
                        </td>
                        <td>{dependency.version}</td>
                        <td>{dependency.dev ? "Development" : "Runtime"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {reference.hasIcons && (
            <p className="note">
              The examples optionally use <code>react-icons</code>. Install it
              or substitute your own SVG icons.
            </p>
          )}
          {item.group === "Markdown" && (
            <p className="note">
              Replace local demonstration media paths with your own assets.{" "}
              <Link href="/docs/markdown">Markdown syntax guide</Link>.
            </p>
          )}
          {item.group === "Diagram" && (
            <p className="note">
              Native React and SVG. No Mermaid engine is required.{" "}
              <Link href="/docs/diagrams">Supported diagram syntax</Link>.
            </p>
          )}
          {item.group === "Charts" && (
            <p className="note">
              <Link href="/docs/charts">Chart syntax and data models</Link>.
            </p>
          )}
        </section>
        <section id="usage">
          <h2>Usage</h2>
          <p>
            Import from the copied source, adjusting the path to the configured
            directory. Load the shared stylesheet once.
          </p>
          <Code code={reference.usage} />
        </section>
        {CustomizationPreview && (
          <section id="variants">
            <h2>Variants and customization</h2>
            {reference.note && <p>{reference.note}</p>}
            <div className="customization-preview">
              <Suspense
                fallback={<p role="status">Loading customization preview…</p>}
              >
                <CustomizationPreview />
              </Suspense>
            </div>
            <Code code={reference.variantUsage} />
          </section>
        )}
        <section id="api-reference">
          <h2>API reference</h2>
          <p>
            Exported type:{" "}
            <code>{reference.primaryType || "See source declaration"}</code>.
            See <Link href="/docs/component-api">shared API conventions</Link>{" "}
            for native attributes and state.
          </p>
          <ApiReference rows={rows} />
          {notes.length > 0 && (
            <details className={s.referenceDetails}>
              <summary>Documented combinations and usage notes</summary>
              <ApiReference rows={notes} />
            </details>
          )}
          {additional.length > 0 && (
            <details className={s.referenceDetails}>
              <summary>Additional exports in this source file</summary>
              {additional.map((api) => (
                <div key={api.symbol}>
                  <h3>
                    {api.symbol} <code>{api.typeName}</code>
                  </h3>
                  {api.props.length ? (
                    <ApiReference
                      rows={api.props.map((prop) => [
                        prop.name,
                        prop.type,
                        prop.defaultValue,
                        prop.description,
                      ])}
                    />
                  ) : (
                    <p>See the exported declaration for its signature.</p>
                  )}
                </div>
              ))}
            </details>
          )}
          <p className="note">
            Source CLI {sourceVersion}. Optional and conditional properties may
            not have a runtime default.
          </p>
        </section>
        <section id="accessibility">
          <h2>Accessibility and customization</h2>
          <p>
            Native attribute, style and ref target:{" "}
            <strong>{reference.target}</strong>. Use supported props before
            overriding copied CSS. Preserve the component's native semantics and
            accessible names, keyboard navigation, forced-colors feedback and
            disabled states.
          </p>
          <p>
            Read the <Link href="/docs/design">design guidelines</Link> and{" "}
            <Link href="/docs/cli">safe update workflow</Link>. Verify the
            application with TypeScript, tests and keyboard/pointer checks.
          </p>
        </section>
        <section id="related">
          <h2>Related components</h2>
          <div className={s.related}>
            {related.map((entry) => (
              <Link prefetch={false} key={entry.id} href={pathFor(entry.id)}>
                {entry.name}
                <LuArrowRight />
              </Link>
            ))}
          </div>
        </section>
        <nav className={s.prevNext} aria-label="Adjacent components">
          {previous ? (
            <Link prefetch={false} href={pathFor(previous.id)}>
              <LuArrowLeft />
              <span>
                <small>Previous</small>
                {previous.name}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link prefetch={false} href={pathFor(next.id)}>
              <span>
                <small>Next</small>
                {next.name}
              </span>
              <LuArrowRight />
            </Link>
          )}
        </nav>
      </article>
      <PageContents page={item.id} sections={sections} />
    </div>
  );
}
