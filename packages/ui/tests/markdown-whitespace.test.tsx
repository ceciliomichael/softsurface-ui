import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { Markdown } from "../src";
afterEach(cleanup);

function gaps(root: Element) {
  return [...root.querySelectorAll(":scope > [data-md-blank-lines]")].map(
    (element) => Number(element.getAttribute("data-md-blank-lines")),
  );
}

it("preserves authored soft breaks without duplicating explicit hard breaks", () => {
  const source =
    "First\n**Bold\ncontinued**\nThird  \nFourth\\\nFifth and `inline code`.";
  const { container, rerender } = render(<Markdown content={source} />);
  expect(container.querySelectorAll("br")).toHaveLength(2);
  rerender(<Markdown content={source} preserveWhitespace />);
  expect(container.querySelectorAll("br")).toHaveLength(5);
  expect(container.querySelector("strong br")).toBeTruthy();
  expect(container.querySelector("code")?.textContent).toBe("inline code");
  rerender(<Markdown content={source} preserveWhitespace={false} />);
  expect(container.querySelectorAll("br")).toHaveLength(2);
});

it.each([
  "\n",
  "\r\n",
  "\r",
])("counts only authored blank lines with %j endings", (newline) => {
  const source = ["", "  ", "First", "", "\t", "", "Second", "", ""].join(
    newline,
  );
  const { container, rerender } = render(
    <Markdown content={source} preserveWhitespace />,
  );
  const root = container.firstElementChild!;
  expect(gaps(root)).toEqual([2, 3, 2]);
  expect(root.querySelectorAll(":scope > p")).toHaveLength(2);
  rerender(
    <Markdown content={["", " ", ""].join(newline)} preserveWhitespace />,
  );
  expect(gaps(root)).toEqual([3]);
  rerender(<Markdown content="" preserveWhitespace />);
  expect(gaps(root)).toEqual([]);
  rerender(
    <Markdown
      content={["First", "Second", "> [!NOTE]", "> First", "> Second"].join(
        newline,
      )}
      preserveWhitespace
    />,
  );
  expect(root.querySelector("p br")).toBeTruthy();
  expect(screen.getByRole("note").querySelectorAll("br")).toHaveLength(1);
});

it("uses explicit quote depths instead of lazy continuation", () => {
  const source =
    "> Hello\n>> **Nested hello**\n> Hi\n>> Nested again\n>>> Deep\n>> Back two\n> Back one\nOutside";
  const { container, rerender } = render(
    <Markdown content={source} preserveWhitespace />,
  );
  const root = container.firstElementChild!;
  const quote = root.querySelector(":scope > blockquote")!;
  expect([...quote.children].map((child) => child.tagName)).toEqual([
    "P",
    "BLOCKQUOTE",
    "P",
    "BLOCKQUOTE",
    "P",
  ]);
  expect(quote.querySelector(":scope > blockquote strong")?.textContent).toBe(
    "Nested hello",
  );
  expect(screen.getByText("Hi").closest("blockquote")).toBe(quote);
  expect(screen.getByText("Back one").closest("blockquote")).toBe(quote);
  expect(
    screen.getByText("Back two").closest("blockquote")?.parentElement,
  ).toBe(quote);
  expect(
    screen.getByText("Deep").closest("blockquote")?.parentElement
      ?.parentElement,
  ).toBe(quote);
  expect(screen.getByText("Outside").closest("blockquote")).toBeNull();
  expect(root.querySelectorAll("[data-md-blank-lines]")).toHaveLength(0);
  rerender(<Markdown content={"> Hello\n>> Nested hello\n> Hi"} />);
  expect(root.querySelector("blockquote blockquote")?.textContent).toContain(
    "Hi",
  );
});

it("retains quote-only blank lines, nested lists and original interactive task line numbers", async () => {
  const changed = vi.fn();
  const source = [
    ">",
    "> Hello",
    ">",
    ">",
    ">> Inner",
    ">>",
    ">> Inner again",
    "> Back",
    ">",
    "",
    "- First",
    "  - Nested",
    "",
    "- [ ] Task",
  ].join("\n");
  const { container } = render(
    <Markdown
      content={source}
      preserveWhitespace
      taskListMode="interactive"
      onTaskChange={changed}
    />,
  );
  const quote = container.querySelector("blockquote")!;
  expect(gaps(quote)).toEqual([1, 2, 1]);
  expect(gaps(quote.querySelector("blockquote")!)).toEqual([1]);
  expect(screen.getByText("Back").closest("blockquote")).toBe(quote);
  expect(screen.getByText("Nested").closest("ul")?.parentElement?.tagName).toBe(
    "LI",
  );
  expect(
    container
      .querySelector("[data-md-blank-before]")
      ?.getAttribute("data-md-blank-before"),
  ).toBe("1");
  await userEvent.click(screen.getByRole("checkbox", { name: "Task" }));
  expect(changed).toHaveBeenCalledExactlyOnceWith({ line: 14, checked: true });
});

it("preserves list indentation when a nested quote closes", () => {
  const { container } = render(
    <Markdown
      content={"> - > Nested\n>   End\n> - New\n\n- First\n  > Quote\n  After"}
      preserveWhitespace
    />,
  );
  expect(screen.getByText("End").closest("blockquote")).toBe(
    container.querySelector("blockquote"),
  );
  expect(screen.getByText("End").closest("li")).toBe(
    screen.getByText("Nested").closest("li"),
  );
  expect(screen.getByText("After").closest("blockquote")).toBeNull();
  expect(screen.getByText("After").closest("li")).toBe(
    screen.getByText("First").closest("li"),
  );
});

it("distinguishes explicit quote markers from indented code and list prefixes", () => {
  const { container, rerender } = render(
    <Markdown content={">> Nested\n>     > literal"} preserveWhitespace />,
  );
  expect(
    container.querySelector("blockquote blockquote")?.textContent,
  ).not.toContain("literal");
  expect(container.querySelector("blockquote pre")?.textContent).toContain(
    "> literal",
  );
  rerender(
    <Markdown content={">> Nested\n    > outside code"} preserveWhitespace />,
  );
  expect(container.querySelector("blockquote")?.textContent).not.toContain(
    "outside code",
  );
  expect(container.querySelector("pre")?.textContent).toContain(
    "> outside code",
  );
  rerender(
    <Markdown content={">> Nested\n>    > Same depth"} preserveWhitespace />,
  );
  expect(
    container.querySelector("blockquote blockquote")?.textContent,
  ).toContain("Same depth");
  rerender(
    <Markdown
      content={"> - > A\n>   > B\n>   C\n> Outside"}
      preserveWhitespace
    />,
  );
  expect(screen.getByText("A", { exact: false }).closest("li")).toBeTruthy();
  const outer = container.querySelector("blockquote")!;
  expect(outer.querySelector("blockquote")?.textContent).toContain("B");
  const continuation = outer.querySelector("li > p");
  expect(continuation?.textContent).toContain("C");
  expect(continuation?.textContent).toContain("Outside");
  expect(continuation?.querySelector("br")).toBeTruthy();
  expect(continuation?.closest("blockquote")).toBe(outer);
});

it("preserves code, filetree, diagram and math payloads instead of inserting spacing within them", async () => {
  const code = "first\n\n  > literal\n\nlast\n";
  const diagram = "flowchart TD\n\nA[Start] --> B[End]\n";
  const source = [
    "```text",
    code,
    "```",
    "",
    "```diagram",
    diagram,
    "```",
    "",
    "",
    "",
    "After diagram",
    "",
    "```filetree",
    "src/\n\n  app.ts",
    "```",
    "",
    "$$",
    "x^2 + y^2",
    "$$",
  ].join("\n");
  const { container } = render(
    <Markdown
      content={source}
      preserveWhitespace
      codeOptions={{ highlight: false }}
    />,
  );
  expect(gaps(container.firstElementChild!)).toEqual([1, 3, 1, 1]);
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: "Copy code" }));
  expect(await navigator.clipboard.readText()).toBe(code);
  expect(
    container.querySelector("svg[data-diagram-kind=flowchart]"),
  ).toBeTruthy();
  expect(screen.getByLabelText("File tree").textContent).toBe(
    "src/\n\n  app.ts",
  );
  await waitFor(() =>
    expect(container.querySelector("[data-display=true]")).toBeTruthy(),
  );
  expect(container.querySelector("blockquote")).toBeNull();
});

it("uses source gaps around every block type in a mixed document", () => {
  const blocks = [
    "# Heading",
    "Paragraph\nSecond line",
    "- One\n  - Nested",
    "1. Ordered\n2. Another",
    "> Quote",
    "> [!NOTE]\n> Callout",
    "| A | B |\n| --- | --- |\n| x | y |",
    "![Image](/example.png)",
    "---",
    "```text\ncode\n```",
    "```diagram\nflowchart TD\nA-->B\n```",
    '```diagram\npie\n"A": 4\n"B": 6\n```',
    "```diagram\nxychart-beta\nx-axis [Jan, Feb]\nbar [2, 3]\n```",
    "```diagram\ngantt\nsection Plan\nTask :2026-12-01, 2d\n```",
    "$$\nx^2\n$$",
    ":::details[More]{open=true}\n\nInside\n\n\nAfter\n\n:::",
    '::image[Image preview]{src="/example.png"}',
    '::video[Video]{src="/demo.webm"}',
    '::audio[Audio]{src="/demo.wav"}',
    '::attachment[Report]{href="/report.pdf"}',
    '::link-preview[Docs]{href="https://example.com"}',
    ":::callout[Custom]{type=tip}\nFirst\n\n\nSecond\n:::",
    ":::definitions\n::term[Term]\n\n::description[Definition]\n:::",
    "::::cards\n:::card[One]\nFirst\n\nSecond\n:::\n\n:::card[Two]\nOther\n:::\n::::",
    ':badge[Stable]{tone=success} :kbd[Ctrl+K] :highlight[text] :underline[under] :sup[2] :sub[3] :abbr[UI]{title="User interface"}',
    ":::figure[Caption]\n![Figure](/example.png)\n:::",
    "End",
  ];
  const source = blocks
    .map((block, index) =>
      index ? "\n".repeat((index % 3) + 2) + block : block,
    )
    .join("");
  const { container } = render(
    <Markdown content={source} preserveWhitespace />,
  );
  expect(gaps(container.firstElementChild!)).toEqual(
    blocks.slice(1).map((_, index) => ((index + 1) % 3) + 1),
  );
  expect(container.querySelectorAll("svg[data-diagram-kind]")).toHaveLength(4);
  expect(container.querySelectorAll("video,audio")).toHaveLength(2);
  expect(screen.getByRole("table")).toBeTruthy();
  expect(screen.getByText("Caption")).toBeTruthy();
  expect(screen.getByText("Stable")).toBeTruthy();
  expect(screen.getByText("Definition").closest("dd")).toBeTruthy();
  expect(
    screen
      .getByText("Inside")
      .parentElement?.querySelectorAll(":scope > [data-md-blank-lines]"),
  ).toHaveLength(3);
  expect(screen.getByRole("link", { name: "Download Report" })).toBeTruthy();
});

it("keeps namespaced references and footnotes functional without adding blank lines inside definitions", () => {
  const { container } = render(
    <Markdown
      content={
        "# Same\n\n[Heading](#same) and reference.[^a]\n\n[^a]: First\n\n    Second\n\n"
      }
      idPrefix="source"
      preserveWhitespace
    />,
  );
  for (const link of container.querySelectorAll('a[href^="#"]')) {
    expect(
      document.getElementById(link.getAttribute("href")!.slice(1)),
    ).toBeTruthy();
  }
  expect(gaps(container.firstElementChild!)).toEqual([1, 1, 2]);
  expect(gaps(container.querySelector("section li")!)).toEqual([1]);
});

it("does not count relocated footnote body gaps a second time in the main document", () => {
  const { container, rerender } = render(
    <Markdown
      content={"[^a]: First\n\n    Second\n\nReference.[^a]"}
      preserveWhitespace
    />,
  );
  expect(gaps(container.firstElementChild!)).toEqual([1]);
  expect(gaps(container.querySelector("section li")!)).toEqual([1]);
  rerender(
    <Markdown
      content={
        "[^a]: First\n\n    Second\n\nReference.[^a] and [^b]\n\n[^b]: Last\n\n"
      }
      preserveWhitespace
    />,
  );
  expect(gaps(container.firstElementChild!)).toEqual([1, 1, 2]);
});
