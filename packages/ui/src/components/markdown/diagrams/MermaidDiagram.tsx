"use client";
import { useEffect, useId, useRef, useState } from "react";
import { Card } from "../../card/Card";
import { Button } from "../../button/Button";
import { Dialog } from "../../dialog/Dialog";
import { Alert } from "../../alert/Alert";
import { Skeleton } from "../../skeleton/Skeleton";
import { CodeBlock } from "../code/CodeBlock";
import { cx } from "../../../utilities/classes";
import { useMergedRef } from "../../../utilities/useMergedRef";
import type { ElementProps } from "../../../utilities/types";
import s from "./MermaidDiagram.module.css";

let queue: Promise<unknown> = Promise.resolve();
function renderDiagram(source: string, id: string, dark: boolean) {
  const work = queue
    .catch(() => undefined)
    .then(async () => {
      const [{ default: mermaid }, { default: DOMPurify }] = await Promise.all([
        import("mermaid"),
        import("dompurify"),
      ]);
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        theme: dark ? "dark" : "neutral",
        htmlLabels: false,
        maxTextSize: 20000,
        maxEdges: 200,
        suppressErrorRendering: true,
        secure: [
          "secure",
          "securityLevel",
          "startOnLoad",
          "maxTextSize",
          "maxEdges",
          "htmlLabels",
          "theme",
          "themeCSS",
          "flowchart",
          "suppressErrorRendering",
        ],
      });
      const { svg } = await mermaid.render(id, source);
      // Keep the engine's styles inside an inert SVG image, never inline DOM.
      return DOMPurify.sanitize(svg, {
        USE_PROFILES: { svg: true, svgFilters: true },
        ADD_TAGS: ["style"],
        FORBID_TAGS: ["a", "foreignObject", "image", "script"],
        FORBID_ATTR: ["href", "xlink:href"],
        ALLOW_DATA_ATTR: false,
      });
    });
  queue = work;
  return work;
}
export interface MermaidDiagramProps
  extends Omit<ElementProps<"div">, "children"> {
  source: string;
  title?: string;
  showSource?: boolean;
}
export function MermaidDiagram({
  source,
  title = "Diagram",
  showSource = true,
  className,
  ref,
  ...props
}: MermaidDiagramProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const root = useRef<HTMLDivElement>(null);
  const mergedRef = useMergedRef(root, ref);
  const [dark, setDark] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [viewSource, setViewSource] = useState(false);
  const [result, setResult] = useState<{
    source: string;
    dark: boolean;
    svg?: string;
    failed?: boolean;
  }>();
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const sync = () => setDark(element.closest('[data-theme="dark"]') !== null);
    sync();
    const observer = new MutationObserver(sync);
    for (
      let node: HTMLElement | null = element;
      node;
      node = node.parentElement
    )
      observer.observe(node, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    let active = true;
    if (
      source.length > 20000 ||
      /%%\s*\{|^\s*---\s*$/m.test(source) ||
      /\bclick\s|\b(?:https?|data|javascript):|url\s*\(|@import|\bimg\s*:|<\/?[a-z]/i.test(
        source,
      )
    ) {
      setResult({ source, dark, failed: true });
      return;
    }
    renderDiagram(source, "ss-mermaid-" + id, dark)
      .then((svg) => {
        if (active) setResult({ source, dark, svg });
      })
      .catch(() => {
        if (active) setResult({ source, dark, failed: true });
      });
    return () => {
      active = false;
    };
  }, [source, dark, id]);
  const match =
    result?.source === source && result.dark === dark ? result : undefined;
  function diagram() {
    return match?.svg ? (
      <div className={s.svg}>
        <img
          alt={title}
          src={
            "data:image/svg+xml;charset=utf-8," + encodeURIComponent(match.svg)
          }
        />
      </div>
    ) : match?.failed ? (
      <Alert title="Unable to render diagram" role="note" tone="warning">
        Check the diagram syntax or use the source view.
      </Alert>
    ) : (
      <Skeleton aria-label="Rendering diagram" style={{ height: 120 }} />
    );
  }
  return (
    <Card {...props} ref={mergedRef} className={cx(s.diagram, className)}>
      <div className={s.header}>
        <strong>{title}</strong>
        {showSource && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewSource(!viewSource)}
          >
            {viewSource ? "Diagram" : "Source"}
          </Button>
        )}
        <Button
          variant="ghost"
          size="sm"
          disabled={!match?.svg}
          onClick={() => setExpanded(true)}
        >
          Expand
        </Button>
      </div>
      {viewSource ? (
        <CodeBlock code={source} language="mermaid" />
      ) : expanded ? (
        <div className={s.placeholder} />
      ) : (
        diagram()
      )}
      <Dialog
        title={title}
        size="xl"
        open={expanded}
        onOpenChange={setExpanded}
      >
        {expanded && diagram()}
      </Dialog>
    </Card>
  );
}
export type DiagramPreviewProps = MermaidDiagramProps;
export function DiagramPreview(props: DiagramPreviewProps) {
  return <MermaidDiagram {...props} />;
}
export interface DiagramSourceProps
  extends Omit<ElementProps<"div">, "children"> {
  source: string;
}
export function DiagramSource({ source, ...props }: DiagramSourceProps) {
  return <CodeBlock {...props} code={source} language="mermaid" />;
}
