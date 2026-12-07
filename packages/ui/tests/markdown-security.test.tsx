import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Markdown } from "../src";
afterEach(cleanup);
it.each([
  false,
  true,
])("blocks raw HTML, unsafe URLs, arbitrary directives and prototype preview keys with preserveWhitespace=%s", (preserveWhitespace) => {
  const source = [
    "<script>alert(1)</script>",
    "",
    "<img src=x onerror=alert(1)>",
    "",
    "[Unsafe](javascript:alert%281%29)",
    "",
    "![Unsafe image](data:image/svg+xml,evil)",
    "",
    '::attachment[Unsafe file]{href="javascript:alert(1)"}',
    "",
    ':::preview{name="constructor"}',
    "Preview fallback",
    ":::",
    "",
    ':badge[Safe]{tone="danger" onclick="alert(1)" style="color:red"}',
  ].join("\n");
  const { container } = render(
    <Markdown
      content={source}
      preserveWhitespace={preserveWhitespace}
      previews={{}}
    />,
  );
  expect(container.querySelector("script,img,[onclick],[onerror]")).toBeNull();
  expect(container.querySelector('a[href^="javascript:"]')).toBeNull();
  expect(
    screen.queryByRole("link", { name: "Download Unsafe file" }),
  ).toBeNull();
  expect(screen.getByText("Preview unavailable")).toBeTruthy();
  expect(screen.getByText("Safe").hasAttribute("style")).toBe(false);
});
it("keeps math and diagrams optional and preserves plaintext when disabled", () => {
  const source =
    "$x^2$\n\n\x60\x60\x60mermaid\nflowchart TD\nA-->B\n\x60\x60\x60";
  const { container } = render(
    <Markdown content={source} extensions={{ math: false, diagrams: false }} />,
  );
  expect(container.textContent).toContain("$x^2$");
  expect(container.textContent).toContain("A-->B");
  expect(container.querySelector("svg[role=img]")).toBeNull();
});

it.each([
  '%%{init: {"securityLevel":"loose"}}%%\nflowchart TD\nA-->B',
  'flowchart TD\nA-->B\nclick A "https://example.com"',
])("rejects unsafe diagram configuration and interactions", async (source) => {
  const { container } = render(
    <Markdown content={"\x60\x60\x60mermaid\n" + source + "\n\x60\x60\x60"} />,
  );
  expect(await screen.findByText("Unable to render diagram")).toBeTruthy();
  expect(container.querySelector("img")).toBeNull();
  expect(container.querySelector("svg[data-diagram-kind]")).toBeNull();
});
