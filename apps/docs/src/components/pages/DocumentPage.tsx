"use client";
import Link from "next/link";
import { Suspense } from "react";
import { Markdown } from "../../../../../packages/ui/src";
import type { DocumentResource } from "../../content/types";
import { guidePages } from "../../content/routes";
import { DocumentActions } from "../reference/DocumentActions";
import { PageContents } from "../reference/PageContents";
import { GuidePage } from "./GuidePage";
import { AgentResources } from "./AgentPage";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import s from "./DocsPages.module.css";

export function DocumentPage({
  resource,
  sourceVersion,
}: {
  resource: DocumentResource;
  sourceVersion?: string;
}) {
  const demo = resource.id === "theming" || resource.id === "elevation";
  const source = resource.content.replace(/^# .+\n+/, "");
  const intro = source.match(/^([^#\n][^\n]*(?:\n(?!\n|#)[^\n]+)*)\n\n/);
  const lead = intro?.[1];
  const body = (lead ? source.slice(intro![0].length) : source).replace(
    resource.id === "ai"
      ? /```bash\nnpx skills add ceciliomichael\/softsurface-ui --skill softsurface-ui\n```\n*/
      : /$^/,
    "",
  );
  const index = guidePages.findIndex((page) => page.id === resource.id);
  const previous = index > 0 ? guidePages[index - 1] : undefined;
  const next = index >= 0 ? guidePages[index + 1] : undefined;
  return (
    <div className={s.referenceLayout + " " + s.guideLayout}>
      <article className={s.article}>
        <div className={s.articleHeader}>
          <div className="eyebrow">
            <Link href="/docs">Docs</Link> / {resource.group}
          </div>
          <div className={s.pageTitle}>
            <h1>{resource.title}</h1>
            <DocumentActions resource={resource} />
          </div>
          {lead && (
            <Markdown
              className={s.guideLead}
              content={lead}
              extensions={{ diagrams: false, directives: false }}
            />
          )}
          {!lead && resource.description && (
            <p className="lead">{resource.description}</p>
          )}
        </div>
        <PageContents page={resource.id} sections={[]} discover mobile />
        {resource.id === "ai" && <AgentResources />}
        {demo && (
          <section id="interactive-preview" className={s.guideDemo}>
            <Suspense
              fallback={<p role="status">Loading interactive preview…</p>}
            >
              <GuidePage page={resource.id} />
            </Suspense>
          </section>
        )}
        <Markdown
          className={s.documentBody}
          data-doc-prose=""
          idPrefix="reference"
          content={body}
          extensions={{
            diagrams: resource.id === "diagram-guide",
            directives: false,
          }}
        />
        {resource.id === "installation" && sourceVersion && (
          <p className={s.versionNote}>
            Source CLI {sourceVersion}. Verify the version installed in your
            project.
          </p>
        )}
        {(previous || next) && (
          <nav className={s.prevNext} aria-label="Adjacent guides">
            {previous ? (
              <Link href={previous.path}>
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
              <Link href={next.path}>
                <span>
                  <small>Next</small>
                  {next.name}
                </span>
                <LuArrowRight />
              </Link>
            )}
          </nav>
        )}
      </article>
      <PageContents page={resource.id} sections={[]} discover />
    </div>
  );
}
