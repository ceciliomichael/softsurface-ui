"use client";
import { useState } from "react";
import { DropdownMenu } from "../../../../../packages/ui/src";
import { LuCopy, LuFileText, LuDownload, LuEllipsis } from "react-icons/lu";
import type { DocumentResource } from "../../content/types";
import s from "./Reference.module.css";

export function DocumentActions({ resource }: { resource: DocumentResource }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(resource.content);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }
  return (
    <div className={s.documentActions}>
      <DropdownMenu
        label="Documentation actions"
        triggerContent={<LuEllipsis />}
        triggerProps={{ size: "sm", variant: "ghost" }}
        iconOnly
        align="end"
        items={[
          {
            id: "copy-page",
            label: "Copy page",
            icon: <LuCopy />,
            onSelect: copy,
          },
          {
            id: "view-markdown",
            label: "View Markdown",
            icon: <LuFileText />,
            href: resource.markdownPath,
          },
          {
            id: "download-markdown",
            label: "Download Markdown",
            icon: <LuDownload />,
            href: resource.markdownPath,
            renderLink: (props) => <a {...props} download />,
          },
        ]}
      />
      <span className={s.copyStatus} role="status">
        {status === "failed"
          ? "Clipboard unavailable. Open Markdown to copy."
          : status === "copied"
            ? "Page copied."
            : ""}
      </span>
    </div>
  );
}
