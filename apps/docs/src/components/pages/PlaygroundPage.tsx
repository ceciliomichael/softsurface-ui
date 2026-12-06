"use client";
import { LuFileText, LuWorkflow, LuArrowRight } from "react-icons/lu";
import { useMarkdownWorkspace } from "../examples/MarkdownPlayground";
import { useDiagramWorkspace } from "../examples/DiagramPlayground";
import { PlaygroundWorkspace } from "../workspace/PlaygroundWorkspace";
import s from "./DocsPages.module.css";

export function PlaygroundPage({ page }: { page: string }) {
  const diagram = page === "diagram-playground";
  const markdownWorkspace = useMarkdownWorkspace();
  const diagramWorkspace = useDiagramWorkspace();
  return (
    <div className={s.playgroundPage}>
      <header className={s.workspaceHeading}>
        <div>
          <div className="eyebrow">Experiment / Workspace</div>
          <h1>Playground</h1>
          <p>Edit Markdown and native diagrams in one interactive workspace.</p>
        </div>
        <div className={s.workspaceNavigation}>
          <nav aria-label="Playground mode" className={s.workspaceLinks}>
            <a
              href="#markdown-playground"
              aria-current={!diagram ? "page" : undefined}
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
          </nav>
          <a
            className={s.inlineLink}
            href={diagram ? "#diagram-guide" : "#markdown-guide"}
          >
            Syntax guide <LuArrowRight />
          </a>
          <a
            className={s.inlineLink}
            href={
              diagram ? "#diagram/api-reference" : "#markdown/api-reference"
            }
          >
            API reference
          </a>
        </div>
      </header>
      <div className="preview workspace-preview">
        <PlaygroundWorkspace
          {...(diagram ? diagramWorkspace : markdownWorkspace)}
        />
      </div>
    </div>
  );
}
