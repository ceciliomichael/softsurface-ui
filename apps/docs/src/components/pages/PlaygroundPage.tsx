"use client";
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
            <a
              href="#markdown-playground"
              aria-current={!diagram && !chart ? "page" : undefined}
            >
              <LuFileText size={15} />
              Markdown
            </a>
            <a
              href="#diagram-playground"
              aria-current={diagram ? "page" : undefined}
            >
              <LuWorkflow size={15} />
              Diagram
            </a>
            <a
              href="#chart-playground"
              aria-current={chart ? "page" : undefined}
            >
              <LuChartNoAxesCombined size={15} />
              Charts
            </a>
          </nav>
          <a
            className={s.inlineLink}
            href={
              chart
                ? "#chart-guide"
                : diagram
                  ? "#diagram-guide"
                  : "#markdown-guide"
            }
          >
            Syntax guide <LuArrowRight />
          </a>
          <a
            className={s.inlineLink}
            href={
              chart
                ? "#" +
                  (chartWorkspace.source.trimStart().startsWith("gantt")
                    ? "gantt-chart"
                    : chartWorkspace.source.trimStart().startsWith("pie")
                      ? "pie-chart"
                      : "xy-chart") +
                  "/api-reference"
                : diagram
                  ? "#diagram/api-reference"
                  : "#markdown/api-reference"
            }
          >
            API reference
          </a>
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
