import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it } from "vitest";
import { Alert, Markdown, Button, MarkdownCallout } from "../src";
afterEach(cleanup);
it("renders native data flow diagrams in Markdown diagram fences", () => {
  const source = [
    "dataFlowDiagram LR",
    "level 0",
    'external A "Customer"',
    'process P "0" "Order management"',
    "A --> P : Order details",
    "P --> A : Confirmation",
  ].join("\n");
  const { container } = render(
    <Markdown content={"\x60\x60\x60diagram\n" + source + "\n\x60\x60\x60"} />,
  );
  expect(
    container.querySelector(
      'svg[data-diagram-kind="dfd"] [data-node-type="dfd-process"]',
    ),
  ).toBeTruthy();
});
it("renders callouts through the shared Alert structure and preserves static semantics", () => {
  render(
    <>
      <Alert title="Tip" tone="success" variant="outline" icon={<svg />}>
        Shared content
      </Alert>
      <MarkdownCallout
        type="tip"
        variant="outline"
        icon={<svg />}
        className="custom-callout"
      >
        Markdown content
      </MarkdownCallout>
    </>,
  );
  const alert = screen.getByRole("status");
  const callout = screen.getByRole("note");
  expect(callout.getAttribute("data-variant")).toBe("outline");
  expect(callout.classList.contains("custom-callout")).toBe(true);
  for (const name of alert.classList)
    expect(callout.classList.contains(name)).toBe(true);
  expect(callout.querySelector("strong")?.className).toBe(
    alert.querySelector("strong")?.className,
  );
  expect(callout.querySelector("strong > span:last-child")?.className).toBe(
    alert.querySelector("strong > span:last-child")?.className,
  );
  expect(callout.querySelector("strong")?.textContent).toBe("Tip");
});
it("preserves the exact file tree source while drawing connected branch characters", () => {
  const tree = "src/\n├── components/\n│   └── Markdown.tsx\n└── App.tsx";
  render(
    <Markdown content={"\x60\x60\x60filetree\n" + tree + "\n\x60\x60\x60"} />,
  );
  const pre = screen.getByLabelText("File tree");
  expect(pre.textContent).toBe(tree);
  expect(
    [...pre.querySelectorAll("[data-branch]")]
      .map((element) => element.textContent)
      .join(""),
  ).toBe("├──│└──└──");
});
it.each([
  false,
  true,
])("renders nested directive groups, registered previews and property tables with preserveWhitespace=%s", async (preserveWhitespace) => {
  const source = [
    "# Setup",
    "",
    "::toc",
    "",
    "::::tabs",
    ":::tab[React]",
    "React instructions",
    ":::",
    ":::tab[Vite]",
    "Vite instructions",
    ":::",
    "::::",
    "",
    ":::details[Advanced]",
    "Hidden settings",
    ":::",
    "",
    "::::steps",
    ":::step[Install]",
    "Install dependencies",
    ":::",
    ":::step[Run]",
    "Start the app",
    ":::",
    "::::",
    "",
    ':badge[Stable]{tone="success"} :kbd[Ctrl+K] :underline[underline] :sup[2]',
    "",
    ":::properties",
    '::property[content]{type="string" required="true" description="Markdown source"}',
    ":::",
    "",
    ':::preview{ name="button" }',
    ":::",
  ].join("\n");
  const { container } = render(
    <Markdown
      content={source}
      preserveWhitespace={preserveWhitespace}
      previews={{ button: <Button>Trusted button</Button> }}
    />,
  );
  expect(
    screen.getByRole("navigation", { name: "Table of contents" }),
  ).toBeTruthy();
  expect(
    screen.getByRole("tab", { name: "React" }).getAttribute("aria-selected"),
  ).toBe("true");
  await userEvent.click(screen.getByRole("tab", { name: "Vite" }));
  expect(screen.getByRole("tabpanel").textContent).toContain(
    "Vite instructions",
  );
  await userEvent.click(screen.getByRole("button", { name: "Advanced" }));
  expect(
    screen.getByRole("region", { name: "Advanced" }).textContent,
  ).toContain("Hidden settings");
  expect(screen.getByText("Install dependencies")).toBeTruthy();
  expect(screen.getByText("Stable")).toBeTruthy();
  expect(container.querySelector("kbd")?.textContent).toBe("Ctrl");
  expect(container.querySelector("u")?.textContent).toBe("underline");
  expect(
    within(screen.getByRole("table")).getByText("Markdown source"),
  ).toBeTruthy();
  expect(screen.getByRole("button", { name: "Trusted button" })).toBeTruthy();
});
it.each([
  false,
  true,
])("handles file trees, figures, attachments and definitions with preserveWhitespace=%s", (preserveWhitespace) => {
  const source = [
    "\x60\x60\x60filetree",
    "src/",
    "  App.tsx",
    "\x60\x60\x60",
    "",
    ":::figure[Example]",
    "![Alt](/example.png)",
    ":::",
    "",
    '::attachment[Report]{href="/report.pdf"}',
    "",
    ":::definitions",
    "::term[Surface]",
    "::description[An elevated container.]",
    ":::",
  ].join("\n");
  const { container } = render(
    <Markdown content={source} preserveWhitespace={preserveWhitespace} />,
  );
  expect(screen.getByLabelText("File tree").textContent).toContain("App.tsx");
  expect(screen.getByRole("img", { name: "Alt" })).toBeTruthy();
  expect(container.querySelector("figcaption")?.textContent).toBe("Example");
  const download = screen.getByRole("link", { name: "Download Report" });
  expect(download.getAttribute("href")).toBe("/report.pdf");
  expect(download.hasAttribute("download")).toBe(true);
  expect(download.querySelector('svg[aria-hidden="true"]')).not.toBeNull();
  expect(download.textContent).toBe("");
  expect(container.querySelector("dt")?.textContent).toBe("Surface");
  expect(container.querySelector("dd")?.textContent).toBe(
    "An elevated container.",
  );
});

it("keeps footnote labels free of hidden focusable heading actions", () => {
  const { container } = render(
    <Markdown content={"# Heading\n\nReference.[^a]\n\n[^a]: Footnote."} />,
  );
  expect(
    screen.getByRole("button", { name: "Copy section link" }),
  ).toBeTruthy();
  const label = container.querySelector("h2.sr-only");
  expect(label).not.toBeNull();
  expect(label?.querySelector("button")).toBeNull();
});
