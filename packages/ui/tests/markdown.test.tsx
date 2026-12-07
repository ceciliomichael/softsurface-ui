import {
  cleanup,
  render,
  screen,
  within,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { Markdown, CodeBlock } from "../src";
afterEach(cleanup);

it.each([
  false,
  true,
])("renders CommonMark, GFM and task lists with preserveWhitespace=%s", async (preserveWhitespace) => {
  const changed = vi.fn();
  const source =
    "# Project\n\nA **bold** and *quiet* ~~old~~ [link](https://example.com).\n\n- Item\n  - Nested\n\n- [x] Ready\n- [ ] Pending\n\n| Name | Status |\n| :--- | ---: |\n| **Atlas** | Ready |\n\n> [!WARNING]\n> Review first.\n\n---";
  const { container, rerender } = render(
    <Markdown
      content={source}
      preserveWhitespace={preserveWhitespace}
      taskListMode="interactive"
      onTaskChange={changed}
    />,
  );
  expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(
    "Project",
  );
  expect(container.querySelector("strong")?.textContent).toContain("bold");
  expect(container.querySelector("em")?.textContent).toBe("quiet");
  expect(container.querySelector("del")?.textContent).toBe("old");
  expect(screen.getByRole("link", { name: "link" }).getAttribute("href")).toBe(
    "https://example.com",
  );
  expect(screen.getByText("Nested").closest("ul")).toBeTruthy();
  expect(screen.getAllByRole("checkbox")).toHaveLength(2);
  expect(
    (screen.getByRole("checkbox", { name: "Ready" }) as HTMLInputElement)
      .checked,
  ).toBe(true);
  const pending = screen.getByRole("checkbox", {
    name: "Pending",
  }) as HTMLInputElement;
  await userEvent.click(pending);
  expect(changed).toHaveBeenCalledExactlyOnceWith({ line: 9, checked: true });
  expect(pending.checked).toBe(false);
  const table = screen.getByRole("table");
  expect(
    within(table).getByRole("columnheader", { name: "Status" }),
  ).toBeTruthy();
  expect(within(table).getByText("Atlas").tagName).toBe("STRONG");
  expect(screen.getByRole("note").textContent).toContain("Warning");
  expect(screen.getByRole("separator")).toBeTruthy();
  rerender(
    <Markdown content={source} preserveWhitespace={preserveWhitespace} />,
  );
  expect(
    (screen.getByRole("checkbox", { name: "Pending" }) as HTMLInputElement)
      .disabled,
  ).toBe(true);
});

it("namespaces heading and footnote links across documents", () => {
  const content =
    "# Same\n\n# Same\n\n[First](#same)\n\nA reference.[^a]\n\n[^a]: A footnote";
  const { container } = render(
    <>
      <Markdown content={content} idPrefix="one" />
      <Markdown content={content} idPrefix="two" />
    </>,
  );
  const ids = [...container.querySelectorAll("[id]")].map(
    (element) => element.id,
  );
  expect(new Set(ids).size).toBe(ids.length);
  expect(container.querySelector("#one-h-same")).not.toBeNull();
  expect(container.querySelector("#one-h-same-2")).not.toBeNull();
  for (const link of container.querySelectorAll('a[href^="#"]')) {
    const id = link.getAttribute("href")!.slice(1);
    expect(document.getElementById(id)).not.toBeNull();
  }
});

it("copies exact source and displays line numbers, highlights and diff states", async () => {
  const user = userEvent.setup();
  const code = "+ added\n- removed";
  const { container } = render(
    <CodeBlock
      code={code}
      language="diff"
      highlight={false}
      lineNumbers
      highlightLines={[2]}
    />,
  );
  expect(container.querySelector('[data-diff="added"]')?.textContent).toContain(
    "+ added",
  );
  expect(
    container.querySelector('[data-highlighted="true"]')?.textContent,
  ).toContain("- removed");
  await user.click(screen.getByRole("button", { name: "Copy code" }));
  expect(await navigator.clipboard.readText()).toBe(code);
  expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy();
});

it("keeps unknown languages and asynchronous updates readable", () => {
  const { rerender } = render(
    <Markdown content={"\x60\x60\x60unknown\noriginal\n\x60\x60\x60"} />,
  );
  expect(screen.getByText("original")).toBeTruthy();
  rerender(<Markdown content={"\x60\x60\x60unknown\nupdated\n\x60\x60\x60"} />);
  expect(screen.getByText("updated")).toBeTruthy();
  expect(screen.queryByText("original")).toBeNull();
});

it("detects language icons from aliases and filenames, with a safe generic fallback", async () => {
  const { container, rerender } = render(
    <CodeBlock code="const ready = true;" language=" JS " highlight={false} />,
  );
  const icon = () => container.querySelector("[data-language-icon]");
  expect(icon()?.getAttribute("data-language-icon")).toBe("javascript");
  expect(icon()?.getAttribute("aria-hidden")).toBe("true");
  expect(icon()?.querySelector("svg")?.getAttribute("fill")).toBe(
    "currentColor",
  );
  expect(screen.getByText("JavaScript")).toBeTruthy();
  rerender(<CodeBlock code="<h1>Hello</h1>" filename="src/Index.HTML" />);
  expect(icon()?.getAttribute("data-language-icon")).toBe("html");
  expect(screen.getByText("src/Index.HTML")).toBeTruthy();
  expect(screen.queryByText("HTML")).toBeNull();
  await waitFor(() => {
    expect(container.querySelector('[style*="--ss-code-light"]')).toBeTruthy();
  });
  rerender(
    <CodeBlock
      code="const value = 1;"
      language="js"
      filename="App.tsx"
      highlight={false}
    />,
  );
  expect(icon()?.getAttribute("data-language-icon")).toBe("tsx");
  expect(screen.getByText("App.tsx")).toBeTruthy();
  expect(screen.queryByText("JavaScript")).toBeNull();
  expect(screen.queryByText("TSX")).toBeNull();
  rerender(
    <CodeBlock code="example" language="constructor" highlight={false} />,
  );
  expect(icon()?.querySelector("svg")?.getAttribute("fill")).toBe("none");
  expect(screen.getByText("constructor")).toBeTruthy();
  rerender(
    <CodeBlock
      code="example"
      language="html"
      showHeader={false}
      highlight={false}
    />,
  );
  expect(icon()).toBeNull();
  expect(screen.getByRole("button", { name: "Copy code" })).toBeTruthy();
});
