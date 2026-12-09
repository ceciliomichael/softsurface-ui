"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Button,
  IconButton,
  Dropdown,
  CodeEditor,
  CodeCopy,
  Tooltip,
  Resizable,
  ResizablePanel,
  ResizableHandle,
} from "../../../../../packages/ui/src";
import {
  LuPanelLeft,
  LuPanelRight,
  LuColumns2,
  LuDownload,
  LuRotateCcw,
  LuMaximize2,
  LuMinimize2,
  LuSearch,
} from "react-icons/lu";
import s from "./Workspace.module.css";

type Mode = "split" | "source" | "preview";
export function PlaygroundWorkspace({
  kind,
  source,
  onSourceChange,
  onReset,
  dirty,
  toolbar,
  children,
}: {
  kind: "markdown" | "diagram" | "chart";
  source: string;
  onSourceChange: (source: string) => void;
  onReset: () => void;
  dirty: boolean;
  toolbar: ReactNode;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1200);
  const [ratio, setRatio] = useState(40);
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("softsurface-workspace-ratio");
      if (
        saved !== null &&
        Number.isFinite(Number(saved)) &&
        Number(saved) >= 25 &&
        Number(saved) <= 75
      )
        setRatio(Number(saved));
    } catch {}
  }, []);
  function resizePanels(sizes: number[]) {
    setRatio(sizes[0]);
    try {
      sessionStorage.setItem("softsurface-workspace-ratio", String(sizes[0]));
    } catch {}
  }
  const [mode, setMode] = useState<Mode>("split");
  const [narrowTab, setNarrowTab] = useState<"source" | "preview">("source");
  const [previewWidth, setPreviewWidth] = useState("auto");
  const [expanded, setExpanded] = useState(false);
  const narrow = width < 760;
  const visibleMode = narrow && mode === "split" ? narrowTab : mode;
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setWidth(element.clientWidth));
    setWidth(element.clientWidth);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!expanded) return;
    const prior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (event: KeyboardEvent) => {
      if (
        !event.defaultPrevented &&
        event.key === "Escape" &&
        !document.querySelector("dialog[open]")
      )
        setExpanded(false);
    };
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = prior;
      document.removeEventListener("keydown", key);
    };
  }, [expanded]);
  const minimum = Math.min(
    45,
    Math.max(25, (280 / Math.max(1, width - 8)) * 100),
  );
  function download() {
    const url = URL.createObjectURL(
      new Blob([source], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = kind === "markdown" ? "document.md" : kind + ".txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }
  function selectMode(value: Mode) {
    if (narrow) {
      if (value !== "split") {
        setNarrowTab(value);
        setMode("split");
      }
    } else setMode(value);
  }
  const label =
    kind === "markdown"
      ? "Markdown source"
      : kind === "chart"
        ? "Chart source"
        : "Diagram source";
  return (
    <div
      ref={root}
      className={s.workspace + " " + (expanded ? s.expanded : "")}
      data-workspace={kind}
      data-mode={visibleMode}
    >
      <div className={s.toolbar}>
        <div className={s.presetControls}>{toolbar}</div>
        <div className={s.actions}>
          <IconButton
            variant="ghost"
            label="Reset source"
            disabled={!dirty}
            onClick={onReset}
          >
            <LuRotateCcw />
          </IconButton>
          <CodeCopy code={source} />
          <IconButton
            variant="ghost"
            label="Download source"
            onClick={download}
          >
            <LuDownload />
          </IconButton>
          <div
            className={s.modeButtons}
            role="group"
            aria-label="Workspace layout"
          >
            <IconButton
              variant={visibleMode === "source" ? "secondary" : "ghost"}
              label="Editor only"
              aria-pressed={visibleMode === "source"}
              onClick={() => selectMode("source")}
            >
              <LuPanelLeft />
            </IconButton>
            {!narrow && (
              <IconButton
                variant={visibleMode === "split" ? "secondary" : "ghost"}
                label="Split view"
                aria-pressed={visibleMode === "split"}
                onClick={() => selectMode("split")}
              >
                <LuColumns2 />
              </IconButton>
            )}
            <IconButton
              variant={visibleMode === "preview" ? "secondary" : "ghost"}
              label="Preview only"
              aria-pressed={visibleMode === "preview"}
              onClick={() => selectMode("preview")}
            >
              <LuPanelRight />
            </IconButton>
          </div>
          <IconButton
            variant="ghost"
            label={expanded ? "Exit expanded workspace" : "Expand workspace"}
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? <LuMinimize2 /> : <LuMaximize2 />}
          </IconButton>
        </div>
      </div>
      {narrow && (
        <div className={s.mobileTabs} role="group" aria-label="Workspace panel">
          <Button
            variant={visibleMode === "source" ? "primary" : "ghost"}
            size="sm"
            onClick={() => {
              setMode("split");
              setNarrowTab("source");
            }}
          >
            Editor
          </Button>
          <Button
            variant={visibleMode === "preview" ? "primary" : "ghost"}
            size="sm"
            onClick={() => {
              setMode("split");
              setNarrowTab("preview");
            }}
          >
            Preview
          </Button>
        </div>
      )}
      <Resizable
        className={s.panels}
        value={[ratio, 100 - ratio]}
        onValueChange={resizePanels}
      >
        <ResizablePanel
          minSize={minimum}
          role="region"
          className={s.editorPanel}
          hidden={visibleMode === "preview"}
          aria-label="Source editor"
        >
          <header className={s.panelHeader}>
            <strong>{label}</strong>
            <div className={s.editorTools}>
              <small>{source.split("\n").length} lines</small>
            </div>
          </header>
          <CodeEditor
            aria-label={label}
            className={s.editor}
            value={source}
            onValueChange={onSourceChange}
            language={kind === "markdown" ? "markdown" : "text"}
            height="100%"
            showToolbar
            showStatusBar={false}
            toolbar={({ ready, searchOpen, openSearch, closeSearch }) => (
              <Tooltip content="Find and replace">
                <IconButton
                  size="sm"
                  variant="ghost"
                  label="Find and replace"
                  disabled={!ready}
                  onClick={() => (searchOpen ? closeSearch() : openSearch())}
                >
                  <LuSearch />
                </IconButton>
              </Tooltip>
            )}
          />
          <footer className={s.panelFooter}>
            <span>{dirty ? "Modified draft" : "Preset source"}</span>
            <span>{source.length.toLocaleString()} characters</span>
          </footer>
        </ResizablePanel>
        <ResizableHandle
          hidden={visibleMode !== "split"}
          aria-label="Resize editor and preview"
        />
        <ResizablePanel
          minSize={minimum}
          role="region"
          className={s.previewPanel}
          hidden={visibleMode === "source"}
          aria-label="Live preview"
        >
          <header className={s.panelHeader}>
            <strong>
              <span className={s.liveDot} />
              Live preview
            </strong>
            <Dropdown
              label="Preview width"
              size="sm"
              value={previewWidth}
              options={[
                { value: "auto", label: "Available width" },
                { value: "768", label: "Tablet · 768px" },
                { value: "390", label: "Phone · 390px" },
              ]}
              onValueChange={setPreviewWidth}
            />
          </header>
          <div
            className={s.previewScroll}
            tabIndex={0}
            role="region"
            aria-label="Preview content"
          >
            <div
              className={s.previewContent}
              style={{
                width: previewWidth === "auto" ? "100%" : previewWidth + "px",
                maxWidth: "100%",
              }}
            >
              {children}
            </div>
          </div>
          <footer className={s.panelFooter}>
            <span>Live rendering</span>
            <span>
              {previewWidth === "auto" ? "Responsive" : previewWidth + "px max"}
            </span>
          </footer>
        </ResizablePanel>
      </Resizable>
    </div>
  );
}
