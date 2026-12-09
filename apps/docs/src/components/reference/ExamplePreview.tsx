"use client";
import { useState, type ReactNode } from "react";
import {
  CodeBlock,
  CodeCopy,
  Dialog,
  IconButton,
  Tabs,
} from "../../../../../packages/ui/src";
import { LuMaximize2 } from "react-icons/lu";
import s from "./Reference.module.css";
export function Code({ code, language }: { code: string; language?: string }) {
  const detected =
    language ?? (/^(npx |npm |pnpm )/.test(code.trimStart()) ? "bash" : "tsx");
  return <CodeBlock code={code} language={detected} className="doc-code" />;
}
export function ExamplePreview({
  title,
  code,
  children,
}: {
  title: string;
  code: string;
  children: ReactNode;
}) {
  const [view, setView] = useState("preview");
  const [expanded, setExpanded] = useState(false);
  return (
    <div className={s.example}>
      <Tabs
        className={s.exampleTabs}
        label="Example view"
        variant="line"
        value={view}
        onValueChange={setView}
        items={[
          {
            value: "preview",
            label: "Preview",
            content: <div className="preview">{!expanded && children}</div>,
          },
          {
            value: "code",
            label: "Code",
            content: (
              <div className={s.codePanel}>
                <Code code={code} />
              </div>
            ),
          },
        ]}
      />
      <div className={s.toolbarActions}>
        <CodeCopy code={code} />
        <IconButton
          label="Expand example"
          variant="ghost"
          size="sm"
          onClick={() => setExpanded(true)}
        >
          <LuMaximize2 />
        </IconButton>
      </div>
      <Dialog
        title={title + " preview"}
        size="full"
        className={s.expandedDialog}
        open={expanded}
        onOpenChange={setExpanded}
      >
        {expanded && <div className={"preview " + s.expanded}>{children}</div>}
      </Dialog>
    </div>
  );
}
