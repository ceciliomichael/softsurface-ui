import { examples } from "../examples";
import { actionCustomizations } from "../examples/actionCustomizations";
import { fieldCustomizations } from "../examples/fieldCustomizations";
import { displayCustomizations } from "../examples/displayCustomizations";
import { overlayCustomizations } from "../examples/overlayCustomizations";
import { markdownCustomizations } from "../examples/markdownCustomizations";
import { markdownSourcePaths } from "../examples/markdown";
import { diagramSourcePaths } from "../examples/diagram";
import { diagramCustomizations } from "../examples/diagramCustomizations";
import { chartCustomizations } from "../examples/chartCustomizations";
import { chartSourcePaths } from "../examples/charts";
import { sidebarCustomizations } from "../examples/sidebar";
import { findReplaceCustomizations } from "../examples/findReplace";
import { codeEditorCustomizations } from "../examples/codeEditor";
const componentSourcePaths: Record<string, string> = {
  ...markdownSourcePaths,
  ...diagramSourcePaths,
  ...chartSourcePaths,
  ResizablePanel: "resizable/Resizable",
  ResizableHandle: "resizable/Resizable",
  SidebarHeader: "sidebar/Sidebar",
  SidebarBrand: "sidebar/Sidebar",
  SidebarContent: "sidebar/Sidebar",
  SidebarFooter: "sidebar/Sidebar",
  SidebarToggle: "sidebar/Sidebar",
  SidebarGroup: "sidebar/SidebarGroup",
  SidebarItem: "sidebar/SidebarItem",
  SidebarDrawer: "sidebar/SidebarDrawer",
};
export const customizations = {
  ...actionCustomizations,
  ...fieldCustomizations,
  ...displayCustomizations,
  ...overlayCustomizations,
  ...markdownCustomizations,
  ...diagramCustomizations,
  ...chartCustomizations,
  ...sidebarCustomizations,
  ...findReplaceCustomizations,
  ...codeEditorCustomizations,
};
export function makeUsage(
  item: (typeof examples)[number],
  customization = false,
) {
  let code = item.code;
  let setup = "";
  if (item.id === "find-replace") {
    setup =
      '  const [text, setText] = useState("Create a project.\\nOpen the project settings.");\n';
    setup += `  const [open, setOpen] = useState(false);
  const [replaceOpen, setReplaceOpen] = useState(false);
  const editor = useRef<HTMLTextAreaElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  function showSearch(replace: boolean) {
    setOpen(true);
    setReplaceOpen(replace);
    requestAnimationFrame(() => {
      const input = panel.current?.querySelector<HTMLInputElement>('input[aria-label="Find"]');
      input?.focus();
      input?.select();
    });
  }
  function closeSearch() {
    setOpen(false);
    editor.current?.focus();
  }
`;
  }
  if (item.id === "stepper" && code.includes("value={step}")) {
    setup = '  const [step, setStep] = useState("details");\n';
  }
  if (item.id === "command-palette") {
    setup =
      '  const [open, setOpen] = useState(false);\n  const [action, setAction] = useState("");\n';
    if (code.includes("value={query}"))
      setup += '  const [query, setQuery] = useState("");\n';
    code =
      "<Button onClick={() => setOpen(true)}>Open command palette</Button>\n" +
      code;
  }
  if (item.id === "color-picker" && code.includes("value={color}")) {
    setup = '  const [color, setColor] = useState("#527DAD");\n';
  }
  if (
    ["dialog", "drawer", "alert-dialog", "popover", "toast"].includes(
      item.id,
    ) &&
    code.includes("open={open}")
  ) {
    setup = "  const [open, setOpen] = useState(false);\n";
    if (item.id !== "popover") {
      code =
        "<Button onClick={() => setOpen(true)}>Open example</Button>\n" + code;
    }
    code = code
      .replaceAll("onClick={save}", "onClick={() => setOpen(false)}")
      .replaceAll(
        "onConfirm={deleteProject}",
        "onConfirm={() => setOpen(false)}",
      );
  }
  if (item.id === "dropdown-menu" && !customization) {
    setup = '  const [action, setAction] = useState("");\n';
    code = code
      .replaceAll(
        "onSelect: editProject",
        'onSelect: () => setAction("Edit selected")',
      )
      .replaceAll(
        "onSelect: deleteProject",
        'onSelect: () => setAction("Delete selected")',
      );
    code += '\n<p role="status">{action}</p>';
  }
  if (item.id === "empty-state" && !customization) {
    setup = "  const [created, setCreated] = useState(false);\n";
    code = code.replace(
      "onClick={createProject}",
      "onClick={() => setCreated(true)}",
    );
    code += '\n{created && <p role="status">Project created.</p>}';
  }
  const symbols = new Map(
    examples.map((example) => [example.name.replaceAll(" ", ""), example.id]),
  );
  for (const symbol of Object.keys(componentSourcePaths)) {
    symbols.set(
      symbol,
      symbol
        .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
        .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
        .toLowerCase(),
    );
  }
  const componentNames = new Set(
    Array.from(
      code.matchAll(/<([A-Z][A-Za-z0-9]*)\b/g),
      (match) => match[1],
    ).filter((symbol) => symbols.has(symbol)),
  );
  const iconNames = [
    ...new Set(
      Array.from(
        code.matchAll(/<(Lu[A-Z][A-Za-z0-9]*)\b/g),
        (match) => match[1],
      ),
    ),
  ];
  const imports = [...componentNames].map((symbol) => {
    if (Object.hasOwn(componentSourcePaths, symbol)) {
      return (
        "import { " +
        symbol +
        ' } from "./components/ui/components/' +
        componentSourcePaths[symbol] +
        '";'
      );
    }
    const name = symbol.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
    const folder =
      symbol === "IconButton"
        ? "button"
        : symbol === "Textarea"
          ? "input"
          : name;
    const file =
      symbol === "IconButton"
        ? "Button"
        : symbol === "Textarea"
          ? "Input"
          : symbol;
    return (
      "import { " +
      symbol +
      ' } from "./components/ui/components/' +
      folder +
      "/" +
      file +
      '";'
    );
  });
  if (code.includes("createTextMetrics(")) {
    imports.push(
      'import { createTextMetrics } from "./components/ui/components/diagram/layout/textMetrics";',
    );
  }
  if (iconNames.length > 0)
    imports.push(
      "import { " + iconNames.join(", ") + ' } from "react-icons/lu";',
    );
  if (setup)
    imports.unshift(
      item.id === "find-replace"
        ? 'import { useRef, useState } from "react";'
        : 'import { useState } from "react";',
    );
  return {
    code:
      '"use client";\n\n' +
      imports.join("\n") +
      "\n\nexport default function Example() {\n" +
      setup +
      "  return (\n    <>\n" +
      code
        .split("\n")
        .map((line) => "      " + line)
        .join("\n") +
      "\n    </>\n  );\n}",
    ids: [...componentNames].map((symbol) => symbols.get(symbol)).join(" "),
    hasIcons: iconNames.length > 0,
  };
}
