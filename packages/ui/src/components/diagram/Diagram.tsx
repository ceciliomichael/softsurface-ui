"use client";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Card } from "../card/Card";
import { Dialog } from "../dialog/Dialog";
import { Alert } from "../alert/Alert";
import { Button } from "../button/Button";
import { cx } from "../../utilities/classes";
import { useMergedRef } from "../../utilities/useMergedRef";
import type { ElementProps } from "../../utilities/types";
import { parseDiagram } from "./parser/parseDiagram";
import { validateData } from "./parser/validation";
import { createTextMetrics } from "./layout/textMetrics";
import { layoutGraph } from "./layout/graphLayout";
import { layoutSequence } from "./layout/sequenceLayout";
import { DiagramCanvas, diagramDimensions } from "./DiagramCanvas";
import { DiagramToolbar } from "./DiagramToolbar";
import { copyDiagramImage } from "./utilities/exportSvg";
import type { DiagramData, DiagramLayout, DiagramTextMetrics } from "./types";
import {
  isExtendedKind,
  type ExtendedChartKind,
} from "../charts/internal/chartModels";
import s from "./Diagram.module.css";

export type DiagramProps = Omit<ElementProps<"div">, "children"> & {
  title?: string;
  showSource?: boolean;
  chartOptions?: {
    kind: "xy" | "pie" | "gantt" | ExtendedChartKind;
    palette?: readonly string[];
    taskColors?: DiagramData["taskColors"];
  };
} & ({ source: string; data?: never } | { data: DiagramData; source?: never });
function useMetrics(root: React.RefObject<HTMLDivElement | null>) {
  const [font, setFont] = useState({
    family: "system-ui, sans-serif",
    size: 13,
    version: 0,
    ready: false,
  });
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let active = true;
    function sync(force = false) {
      if (!active || !element) return;
      const style = getComputedStyle(element);
      const family = style.fontFamily;
      const size =
        Number.parseFloat(style.getPropertyValue("--ss-font-size-control")) ||
        13;
      setFont((previous) =>
        previous.ready &&
        previous.family === family &&
        previous.size === size &&
        !force
          ? previous
          : {
              family,
              size,
              version: previous.version + (force ? 1 : 0),
              ready: true,
            },
      );
    }
    sync();
    const observer = new MutationObserver(() => sync());
    for (
      let node: HTMLElement | null = element;
      node;
      node = node.parentElement
    )
      observer.observe(node, {
        attributes: true,
        attributeFilter: ["class", "style", "data-theme"],
      });
    const loaded = () => sync(true);
    document.fonts?.ready.then(loaded);
    document.fonts?.addEventListener("loadingdone", loaded);
    return () => {
      active = false;
      observer.disconnect();
      document.fonts?.removeEventListener("loadingdone", loaded);
    };
  }, [root]);
  return useMemo(
    () => createTextMetrics(font.family, font.size, font.ready),
    [font],
  );
}
type ZoomMode = "auto" | "fit" | number;
function DiagramViewport({
  data,
  layout,
  metrics,
  title,
  zoom,
  onZoomChange,
  onResolvedZoom,
  resetKey,
  svgRef,
}: {
  data: DiagramData;
  layout?: DiagramLayout;
  metrics: DiagramTextMetrics;
  title: string;
  zoom: ZoomMode;
  onZoomChange: (zoom: number) => void;
  onResolvedZoom: (zoom: number) => void;
  resetKey: number;
  svgRef: React.RefObject<SVGSVGElement | null>;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const wheelAnchor = useRef<{
    x: number;
    y: number;
    clientX: number;
    clientY: number;
    nextScale: number;
  } | null>(null);
  const [viewportSize, setViewportSize] = useState({ width: 0, maxHeight: 0 });
  const hovering = useRef(false);
  const [spaceHeld, setSpaceHeld] = useState(false);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{
    x: number;
    y: number;
    left: number;
    top: number;
  } | null>(null);
  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const sync = () => {
      const width = element.clientWidth;
      const style = getComputedStyle(element);
      // A growing, zero-basis viewport receives its height from the parent
      // panel rather than its content or the standalone max-height limit.
      const fillsPanel =
        Number.parseFloat(style.flexGrow) > 0 &&
        Number.parseFloat(style.flexBasis) === 0;
      const maxHeight = fillsPanel
        ? element.clientHeight
        : Number.parseFloat(style.maxHeight) || 0;
      setViewportSize((previous) =>
        previous.width === width && previous.maxHeight === maxHeight
          ? previous
          : { width, maxHeight },
      );
    };
    sync();
    const observer =
      typeof ResizeObserver === "undefined"
        ? undefined
        : new ResizeObserver(sync);
    observer?.observe(element);
    window.addEventListener("resize", sync);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, []);
  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.code !== "Space" ||
        event.ctrlKey ||
        event.altKey ||
        event.metaKey
      )
        return;
      if (!hovering.current && !element.contains(document.activeElement))
        return;
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest(
          "input, textarea, select, button, a[href], [contenteditable]:not([contenteditable='false']), [role='textbox'], [role='button']",
        )
      )
        return;
      // Only capture Space when the canvas is the active interaction surface.
      if (event.defaultPrevented) return;
      event.preventDefault();
      setSpaceHeld(true);
    };
    const release = (event: KeyboardEvent) => {
      if (event.code === "Space") setSpaceHeld(false);
    };
    const cancel = () => {
      setSpaceHeld(false);
      setDragging(false);
      drag.current = null;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", release);
    window.addEventListener("blur", cancel);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", release);
      window.removeEventListener("blur", cancel);
    };
  }, []);
  useEffect(() => {
    if (viewport.current) {
      viewport.current.scrollLeft = 0;
      viewport.current.scrollTop = 0;
    }
  }, [resetKey]);
  const size = diagramDimensions(data, layout, metrics);
  const widthRatio = viewportSize.width ? viewportSize.width / size.width : 1;
  const heightRatio = viewportSize.maxHeight
    ? viewportSize.maxHeight / size.height
    : 1;
  let scale: number;
  if (zoom === "fit") scale = Math.min(1, widthRatio, heightRatio);
  else if (zoom === "auto")
    scale = data.kind === "gantt" ? 1 : Math.min(1, Math.max(0.85, widthRatio));
  else scale = zoom;
  useEffect(() => onResolvedZoom(scale), [scale, onResolvedZoom]);
  // A non-passive listener is needed to cancel browser zoom. Keep it local
  // to this viewport so ordinary page scrolling and zoom remain available.
  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey) return;
      event.preventDefault();
      if (!event.deltaY || !svgRef.current) return;
      const current = wheelAnchor.current?.nextScale ?? scale;
      if (event.deltaY > 0 && current <= 0.25) return;
      const delta =
        event.deltaY *
        (event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? element.clientHeight
            : 1);
      const nextScale = Math.min(
        3,
        Math.max(0.25, current * Math.exp(-delta * 0.002)),
      );
      if (current === nextScale) return;
      const rect = svgRef.current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      wheelAnchor.current = {
        x: (event.clientX - rect.left) / rect.width,
        y: (event.clientY - rect.top) / rect.height,
        clientX: event.clientX,
        clientY: event.clientY,
        nextScale,
      };
      onZoomChange(nextScale);
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, [scale, onZoomChange, svgRef]);
  useLayoutEffect(() => {
    const anchor = wheelAnchor.current;
    const element = viewport.current;
    const svg = svgRef.current;
    if (!anchor || !element || !svg) return;
    wheelAnchor.current = null;
    const rect = svg.getBoundingClientRect();
    element.scrollLeft += rect.left + anchor.x * rect.width - anchor.clientX;
    element.scrollTop += rect.top + anchor.y * rect.height - anchor.clientY;
  }, [scale, svgRef]);
  return (
    <div
      ref={viewport}
      className={s.viewport}
      tabIndex={0}
      aria-label="Diagram canvas; scroll to pan"
      aria-description="Hold Control and scroll to zoom. Hold Space and drag to pan."
      data-space-held={spaceHeld || undefined}
      data-dragging={dragging || undefined}
      onPointerEnter={() => {
        hovering.current = true;
      }}
      onPointerLeave={() => {
        hovering.current = false;
        if (!drag.current) setSpaceHeld(false);
      }}
      onPointerDown={(event) => {
        if (
          event.button !== 0 ||
          event.pointerType !== "mouse" ||
          !viewport.current
        )
          return;
        const element = viewport.current;
        element.focus({ preventScroll: true });
        if (
          element.scrollWidth <= element.clientWidth &&
          element.scrollHeight <= element.clientHeight
        )
          return;
        drag.current = {
          x: event.clientX,
          y: event.clientY,
          left: element.scrollLeft,
          top: element.scrollTop,
        };
        event.preventDefault();
        setDragging(true);
        element.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        const start = drag.current,
          element = viewport.current;
        if (!start || !element) return;
        element.scrollLeft = start.left + start.x - event.clientX;
        element.scrollTop = start.top + start.y - event.clientY;
      }}
      onPointerUp={() => {
        drag.current = null;
        setDragging(false);
      }}
      onPointerCancel={() => {
        drag.current = null;
        setDragging(false);
      }}
      onLostPointerCapture={() => {
        drag.current = null;
        setDragging(false);
      }}
    >
      <DiagramCanvas
        ref={svgRef}
        data={data}
        layout={layout}
        metrics={metrics}
        title={title}
        style={{ width: size.width * scale, height: "auto", maxWidth: "none" }}
      />
    </div>
  );
}
export interface DiagramSourceProps
  extends Omit<ElementProps<"div">, "children"> {
  source: string;
}
export function DiagramSource({
  source,
  className,
  ...props
}: DiagramSourceProps) {
  const [status, setStatus] = useState("Copy source");
  return (
    <div {...props} className={cx(s.source, className)}>
      <div className={s.sourceHeader}>
        <span>Diagram source</span>
        <Button
          size="sm"
          variant="ghost"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(source);
              setStatus("Copied");
            } catch {
              setStatus("Copy unavailable");
            }
          }}
        >
          {status}
        </Button>
      </div>
      <pre tabIndex={0}>
        <code>{source}</code>
      </pre>
    </div>
  );
}
export function Diagram({
  source,
  data,
  title = "Diagram",
  showSource = true,
  chartOptions,
  className,
  ref,
  ...props
}: DiagramProps) {
  const root = useRef<HTMLDivElement>(null);
  const mergedRef = useMergedRef(root, ref);
  const svg = useRef<SVGSVGElement>(null);
  const expandedSvg = useRef<SVGSVGElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [sourceView, setSourceView] = useState(false);
  const [zoom, setZoom] = useState<ZoomMode>("auto");
  const [resolvedZoom, setResolvedZoom] = useState(1);
  const [resetKey, setResetKey] = useState(0);
  const metrics = useMetrics(root);
  const result = useMemo(() => {
    try {
      let model = data ? validateData(data) : parseDiagram(source ?? "");
      if (chartOptions) {
        if (model.kind !== chartOptions.kind)
          throw new Error("Expected " + chartOptions.kind + " chart source.");
        if (model.chart && chartOptions.palette)
          model = {
            ...model,
            chart: { ...model.chart, palette: chartOptions.palette },
          };
        if (model.extendedChart && chartOptions.palette)
          model = {
            ...model,
            extendedChart: {
              ...model.extendedChart,
              palette: chartOptions.palette,
            },
          };
        if (chartOptions.taskColors)
          model = {
            ...model,
            taskColors: {
              sections: {
                ...model.taskColors?.sections,
                ...chartOptions.taskColors.sections,
              },
              statuses: {
                ...model.taskColors?.statuses,
                ...chartOptions.taskColors.statuses,
              },
            },
          };
        validateData(model);
      }
      let layout: DiagramLayout | undefined;
      if (model.kind === "sequence") layout = layoutSequence(model, metrics);
      else if (
        !isExtendedKind(model.kind) &&
        !["gantt", "pie", "xy"].includes(model.kind ?? "flowchart")
      )
        layout = layoutGraph(model, metrics);
      return { model, layout, error: undefined };
    } catch (error) {
      return {
        model: undefined,
        layout: undefined,
        error: error instanceof Error ? error.message : "Invalid diagram.",
      };
    }
  }, [source, data, metrics, chartOptions]);
  const effectiveTitle = result.model?.title ?? title;
  const sourceText =
    source ??
    (data?.extendedChart
      ? data.extendedChart.kind +
        "Chart\n" +
        JSON.stringify(
          {
            data: data.extendedChart.data,
            palette: data.extendedChart.palette,
            title: data.title,
          },
          null,
          2,
        )
      : JSON.stringify(data, null, 2));
  async function copyImage() {
    const element = expanded ? expandedSvg.current : svg.current;
    if (!element) throw new Error("Diagram unavailable.");
    await copyDiagramImage(element);
  }
  function viewer(isExpanded = false) {
    if (!result.model)
      return (
        <Alert title="Unable to render diagram" tone="warning" role="note">
          {result.error}
        </Alert>
      );
    return (
      <DiagramViewport
        data={result.model}
        layout={result.layout}
        metrics={metrics}
        title={effectiveTitle}
        zoom={zoom}
        onZoomChange={setZoom}
        onResolvedZoom={setResolvedZoom}
        resetKey={resetKey}
        svgRef={isExpanded ? expandedSvg : svg}
      />
    );
  }
  function toolbar(isExpanded = false) {
    return (
      <DiagramToolbar
        zoom={resolvedZoom}
        onZoomChange={setZoom}
        onFit={() => {
          setZoom("fit");
          setResetKey((value) => value + 1);
        }}
        onReset={() => {
          setZoom("auto");
          setResetKey((value) => value + 1);
        }}
        onExport={copyImage}
        onExpand={
          isExpanded
            ? undefined
            : () => {
                setSourceView(false);
                setExpanded(true);
              }
        }
        onSource={
          !isExpanded && showSource
            ? () => setSourceView((value) => !value)
            : undefined
        }
        showingSource={sourceView}
        disabled={!result.model || sourceView}
      />
    );
  }
  return (
    <Card {...props} ref={mergedRef} className={cx(s.diagram, className)}>
      <div className={s.header}>
        <strong>{effectiveTitle}</strong>
        {toolbar()}
      </div>
      {sourceView ? (
        <DiagramSource source={sourceText} />
      ) : expanded ? (
        <div className={s.placeholder} />
      ) : (
        viewer()
      )}
      <Dialog
        title={effectiveTitle}
        size="xl"
        open={expanded}
        onOpenChange={setExpanded}
      >
        {expanded && (
          <div className={s.expanded}>
            {toolbar(true)}
            {viewer(true)}
          </div>
        )}
      </Dialog>
    </Card>
  );
}
export type DiagramPreviewProps = DiagramProps;
export function DiagramPreview(props: DiagramPreviewProps) {
  return <Diagram {...props} />;
}
export type {
  DiagramData,
  DiagramNodeData,
  DiagramEdgeData,
  DiagramGroupData,
  DiagramLayout,
  DiagramTextMetrics,
  NodeType,
  Direction,
} from "./types";
export { parseDiagram } from "./parser/parseDiagram";
export { layoutGraph } from "./layout/graphLayout";
export { createTextMetrics } from "./layout/textMetrics";
export * from "./DiagramCanvas";
export * from "./DiagramToolbar";
export * from "./nodes/DiagramNode";
export * from "./nodes/FlowchartNodes";
export * from "./nodes/UMLNodes";
export * from "./nodes/DiagramGroup";
export * from "./edges/DiagramEdge";
export * from "./edges/DiagramEdgeLabel";
