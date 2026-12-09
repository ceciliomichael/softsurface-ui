"use client";
import { useRef, useState, type ReactNode } from "react";
import {
  Button,
  Checkbox,
  Dropdown,
  FindReplace,
  Textarea,
  type FindReplaceProps,
  type FindOptions,
  type TextMatch,
} from "../../../../../packages/ui/src";
import { LuSearch, LuArrowUp, LuArrowDown } from "react-icons/lu";
import type { ComponentExample } from "./types";
import type { CustomizationExamples } from "./customizationTypes";

const sample =
  "Create a project.\nOpen the project settings.\nProject notes and PROJECT status.\nReview your project before publishing.";

function Demo({
  config = {},
  controls,
}: {
  config?: Partial<FindReplaceProps>;
  controls?: ReactNode;
}) {
  const [text, setText] = useState(sample);
  const [open, setOpen] = useState(false);
  const [replaceOpen, setReplaceOpen] = useState(false);
  const [match, setMatch] = useState<TextMatch | null>(null);
  const editor = useRef<HTMLTextAreaElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  function showSearch(replace = false) {
    setOpen(true);
    setReplaceOpen(replace);
    requestAnimationFrame(() => {
      const input = panel.current?.querySelector<HTMLInputElement>(
        'input[aria-label="Find"]',
      );
      input?.focus();
      input?.select();
    });
  }
  const changeMatch = (next: TextMatch | null) => {
    setMatch(next);
    if (next) editor.current?.setSelectionRange(next.start, next.end);
  };
  function close() {
    setOpen(false);
    setMatch(null);
    editor.current?.focus();
  }
  return (
    <div
      style={{
        display: "grid",
        gap: 8,
        width: "100%",
        maxWidth: 640,
        minWidth: 0,
        marginInline: "auto",
      }}
      onKeyDown={(event) => {
        if (event.defaultPrevented) return;
        if (event.key === "Escape" && open) {
          event.preventDefault();
          event.stopPropagation();
          close();
          return;
        }
        if (
          (event.ctrlKey || event.metaKey) &&
          !event.altKey &&
          ["f", "h"].includes(event.key.toLowerCase())
        ) {
          event.preventDefault();
          showSearch(event.key.toLowerCase() === "h");
        }
      }}
    >
      {controls}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
        }}
      >
        <Button
          size="sm"
          variant="ghost"
          leadingIcon={<LuSearch />}
          onClick={() => (open ? close() : showSearch())}
          aria-expanded={open}
        >
          {open ? "Hide search" : "Find and replace"}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setText(sample)}>
          Reset text
        </Button>
      </div>
      <div style={{ position: "relative", minWidth: 0 }}>
        <Textarea
          ref={editor}
          aria-label="Example editor"
          rows={12}
          value={text}
          onValueChange={setText}
          spellCheck={false}
        />
        {open && (
          <div
            ref={panel}
            role="dialog"
            aria-label="Find and replace"
            aria-modal={false}
            style={{
              position: "absolute",
              top: 8,
              right: 8,
              width: "calc(100% - 16px)",
              maxWidth: 520,
              zIndex: "var(--ss-z-floating)",
            }}
          >
            <FindReplace
              text={text}
              onTextChange={setText}
              defaultQuery="project"
              defaultReplacement="workspace"
              variant="floating"
              replaceOpen={replaceOpen}
              onReplaceOpenChange={setReplaceOpen}
              onMatchChange={changeMatch}
              onClose={close}
              {...config}
            />
          </div>
        )}
      </div>
      {open && match && (
        <div
          style={{
            fontSize: "var(--ss-font-size-small)",
            color: "var(--ss-muted)",
            overflowWrap: "anywhere",
          }}
        >
          Selected:{" "}
          <mark
            style={{
              background: "var(--ss-selected)",
              color: "var(--ss-text)",
            }}
          >
            {match.text || "(empty match)"}
          </mark>{" "}
          at offset {match.start}
        </div>
      )}
    </div>
  );
}

function Preview() {
  return <Demo />;
}
function Variants() {
  const [variant, setVariant] =
    useState<NonNullable<FindReplaceProps["variant"]>>("floating");
  const [size, setSize] = useState<NonNullable<FindReplaceProps["size"]>>("sm");
  const [inputVariant, setInputVariant] =
    useState<NonNullable<FindReplaceProps["inputVariant"]>>("default");
  const [background, setBackground] = useState("secondary");
  const [allowReplace, setAllowReplace] = useState(true);
  const [readOnly, setReadOnly] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [customIcons, setCustomIcons] = useState(false);
  const [enabled, setEnabled] = useState<(keyof FindOptions)[]>([
    "matchCase",
    "wholeWord",
    "regex",
    "preserveCase",
  ]);
  const opts = (values: string[]) =>
    values.map((value) => ({ value, label: value }));
  return (
    <Demo
      config={{
        variant,
        size,
        inputVariant,
        background,
        allowReplace,
        readOnly,
        disabled,
        enabledOptions: enabled,
        icons: customIcons
          ? { previous: <LuArrowUp />, next: <LuArrowDown /> }
          : undefined,
      }}
      controls={
        <>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(min(100%,130px),1fr))",
              gap: 8,
            }}
          >
            <Dropdown
              label="FindReplace variant"
              options={opts(["inline", "floating"])}
              value={variant}
              onValueChange={(v) => setVariant(v as typeof variant)}
            />
            <Dropdown
              label="FindReplace size"
              options={opts(["sm", "md", "lg"])}
              value={size}
              onValueChange={(v) => setSize(v as typeof size)}
            />
            <Dropdown
              label="FindReplace input variant"
              options={opts(["default", "outline", "ghost"])}
              value={inputVariant}
              onValueChange={(v) => setInputVariant(v as typeof inputVariant)}
            />
            <Dropdown
              label="FindReplace background"
              options={opts(["default", "secondary", "transparent"])}
              value={background}
              onValueChange={setBackground}
            />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <Checkbox
              label="Allow replace"
              checked={allowReplace}
              onCheckedChange={setAllowReplace}
            />
            <Checkbox
              label="Read only"
              checked={readOnly}
              onCheckedChange={setReadOnly}
            />
            <Checkbox
              label="Disabled"
              checked={disabled}
              onCheckedChange={setDisabled}
            />
            <Checkbox
              label="Custom icons"
              checked={customIcons}
              onCheckedChange={setCustomIcons}
            />
            {(["matchCase", "wholeWord", "regex", "preserveCase"] as const).map(
              (key) => (
                <Checkbox
                  key={key}
                  label={
                    {
                      matchCase: "Case option",
                      wholeWord: "Word option",
                      regex: "Regex option",
                      preserveCase: "Preserve case option",
                    }[key]
                  }
                  checked={enabled.includes(key)}
                  onCheckedChange={(v) =>
                    setEnabled((old) =>
                      v ? [...old, key] : old.filter((k) => k !== key),
                    )
                  }
                />
              ),
            )}
          </div>
        </>
      }
    />
  );
}

export const findReplaceExamples: ComponentExample[] = [
  {
    id: "find-replace",
    name: "Find Replace",
    group: "Actions",
    description:
      "A compact editor-independent search and replacement panel with live match navigation and customizable search options.",
    Preview,
    code: `<Button onClick={() => showSearch(false)}>Find (Ctrl + F)</Button>
<div
  style={{ position: "relative", minWidth: 0 }}
  onKeyDown={event => {
    if ((event.ctrlKey || event.metaKey) && !event.altKey &&
        ["f", "h"].includes(event.key.toLowerCase())) {
      event.preventDefault();
      showSearch(event.key.toLowerCase() === "h");
    }
  }}
>
  <Textarea ref={editor} value={text} onValueChange={setText} rows={12} />
  {open && (
    <div ref={panel} role="dialog" aria-label="Find and replace" aria-modal={false}
      style={{ position: "absolute", top: 8, right: 8, width: "calc(100% - 16px)", maxWidth: 520, zIndex: "var(--ss-z-floating)" }}>
      <FindReplace
        text={text}
        onTextChange={setText}
        variant="floating"
        replaceOpen={replaceOpen}
        onReplaceOpenChange={setReplaceOpen}
        onMatchChange={match => {
          if (match) editor.current?.setSelectionRange(match.start, match.end);
        }}
        onClose={closeSearch}
      />
    </div>
  )}
</div>`,
    api: [
      ["text / defaultText", "string", "empty"],
      ["onTextChange", "(text: string) => void", "optional"],
      ["query / defaultQuery", "string", "empty"],
      ["onQueryChange", "(query: string) => void", "optional"],
      ["replacement / defaultReplacement", "string", "empty"],
      ["onReplacementChange", "(replacement: string) => void", "optional"],
      [
        "onMatchChange",
        "(match: TextMatch | null, index: number) => void",
        "optional",
      ],
      [
        "options / defaultOptions",
        "FindOptions / Partial<FindOptions>",
        "all false",
      ],
      ["onOptionsChange", "(options: FindOptions) => void", "optional"],
    ],
  },
];

export const findReplaceCustomizations: CustomizationExamples = {
  "find-replace": {
    Preview: Variants,
    code: `<Button onClick={() => showSearch(true)}>Find and replace (Ctrl + H)</Button>
<div style={{ position: "relative", minWidth: 0 }}>
  <Textarea ref={editor} value={text} onValueChange={setText} rows={12} />
  {open && (
    <div ref={panel} role="dialog" aria-label="Find and replace" aria-modal={false}
      style={{ position: "absolute", top: 8, right: 8, width: "calc(100% - 16px)", maxWidth: 520, zIndex: "var(--ss-z-floating)" }}>
      <FindReplace
  text={text}
  onTextChange={setText}
  variant="floating"
  size="sm"
  inputVariant="outline"
  background="secondary"
  allowReplace
  replaceOpen={replaceOpen}
  onReplaceOpenChange={setReplaceOpen}
  defaultQuery="project"
  defaultReplacement="workspace"
  defaultOptions={{ wholeWord: true }}
  enabledOptions={["matchCase", "wholeWord", "regex", "preserveCase"]}
  icons={{ previous: <LuArrowUp />, next: <LuArrowDown /> }}
  onClose={closeSearch}
      />
    </div>
  )}
</div>`,
    api: [
      ["variant", "inline | floating", "inline"],
      ["size", "sm | md | lg", "sm"],
      ["inputVariant", "default | outline | ghost", "default"],
      [
        "background",
        "Card surface preset or CSS color",
        "secondary (floating); variant default (inline)",
      ],
      ["allowReplace", "boolean", "true"],
      ["replaceOpen / defaultReplaceOpen", "boolean", "false"],
      ["onReplaceOpenChange", "(open: boolean) => void", "optional"],
      ["enabledOptions", "readonly (keyof FindOptions)[]", "all"],
      ["icons", "Partial<Record<FindReplaceIcon, ReactNode>>", "built-in"],
      ["readOnly / disabled / autoFocus", "boolean", "false"],
      ["onClose", "() => void", "optional"],
      [
        "label / findPlaceholder / replacePlaceholder",
        "string",
        "Find and replace / Find / Replace",
      ],
    ],
    note: "Open search with Ctrl/Cmd+F, or replacement with Ctrl/Cmd+H inside the editor. The non-modal overlay leaves editor dimensions and editing unchanged. Enter and Shift+Enter navigate from Find; Enter replaces from Replace. Escape closes and returns focus to the editor. Use onMatchChange to select or reveal ranges; useFindReplace provides the same behavior without the panel. Floating is a surface variant; position it within a relative editor container. Regex uses JavaScript syntax and runs synchronously on local text.",
  },
};
