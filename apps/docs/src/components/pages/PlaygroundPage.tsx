"use client";
import Link from "next/link";
import { pathFor } from "../../content/routes";
import {
  LuFileText,
  LuWorkflow,
  LuArrowRight,
  LuChartNoAxesCombined,
} from "react-icons/lu";
import { useMarkdownWorkspace } from "../examples/MarkdownPlayground";
import { useDiagramWorkspace } from "../examples/DiagramPlayground";
import { useChartWorkspace } from "../examples/ChartPlayground";
import { PlaygroundWorkspace } from "../workspace/PlaygroundWorkspace";
import s from "./DocsPages.module.css";

export function PlaygroundPage({ page }: { page: string }) {
  const diagram = page === "diagram-playground";
  const chart = page === "chart-playground";
  const markdownWorkspace = useMarkdownWorkspace();
  const diagramWorkspace = useDiagramWorkspace();
  const chartWorkspace = useChartWorkspace();
  return (
    <div className={s.playgroundPage}>
      <header className={s.workspaceHeading}>
        <div>
          <div className="eyebrow">Experiment / Workspace</div>
          <h1>Playground</h1>
          <p>
            Edit Markdown, native diagrams and charts in one interactive
            workspace.
          </p>
        </div>
        <div className={s.workspaceNavigation}>
          <nav aria-label="Playground mode" className={s.workspaceLinks}>
            <Link
              href="/playground/markdown"
              aria-current={!diagram && !chart ? "page" : undefined}
            >
              <LuFileText size={15} />
              Markdown
            </Link>
            <Link
              href="/playground/diagram"
              aria-current={diagram ? "page" : undefined}
            >
              <LuWorkflow size={15} />
              Diagram
            </Link>
            <Link
              href="/playground/chart"
              aria-current={chart ? "page" : undefined}
            >
              <LuChartNoAxesCombined size={15} />
              Charts
            </Link>
          </nav>
          <Link
            className={s.inlineLink}
            href={
              chart
                ? "/docs/charts"
                : diagram
                  ? "/docs/diagrams"
                  : "/docs/markdown"
            }
          >
            Syntax guide <LuArrowRight />
          </Link>
          <Link
            className={s.inlineLink}
            href={
              chart
                ? pathFor(chartWorkspace.chartId, "api-reference")
                : diagram
                  ? pathFor("diagram", "api-reference")
                  : pathFor("markdown", "api-reference")
            }
          >
            API reference
          </Link>
        </div>
      </header>
      <div className="preview workspace-preview">
        <PlaygroundWorkspace
          {...(chart
            ? chartWorkspace
            : diagram
              ? diagramWorkspace
              : markdownWorkspace)}
        />
      </div>
    </div>
  );
}
