import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it } from "vitest";
import { Diagram, Markdown } from "../src";
import { createRef } from "react";
afterEach(cleanup);
it("renders UML dependency text without badges while preserving authored source and direction", () => {
  const source =
    'usecase\nsystemBoundary "System"\nA("Base")\nB("Optional")\nend\nB ..> A : <<extend>>';
  const { container } = render(<Diagram source={source} />);
  const label = container.querySelector('[data-edge-label="<<extend>>"]');
  expect(label?.textContent).toBe("«extend»");
  expect(label?.querySelector("rect")).toBeNull();
  expect(
    container
      .querySelector('[data-edge-from="B"][data-edge-to="A"]')
      ?.getAttribute("marker-end"),
  ).toMatch(/-open\)$/);
});
it("renders activity Yes and No as semantic badges without brackets", () => {
  const { container } = render(
    <Diagram
      source={
        "activityDiagram\n|Service|\nstart\nif (Accepted?) then (yes)\n:Approve;\nelse (no)\n:Reject;\nendif\nstop"
      }
    />,
  );
  for (const [label, tone] of [
    ["Yes", "success"],
    ["No", "danger"],
  ]) {
    const badge = container.querySelector('[data-edge-label="' + label + '"]');
    expect(badge?.textContent).toBe(label);
    expect(badge?.getAttribute("data-tone")).toBe(tone);
    expect(badge?.querySelector("rect")).toBeTruthy();
  }
});
it("renders compact ER attributes, key indicators and relationship cards", () => {
  const { container } = render(
    <Diagram
      source={
        "erDiagram\nCUSTOMER {\nUUID id PK\nstring email UK\n}\nORDER {\nUUID id PK\nUUID customer_id FK\n}\nCUSTOMER ||--o{ ORDER : places"
      }
    />,
  );
  expect(container.querySelectorAll("[data-entity-attributes]")).toHaveLength(
    2,
  );
  expect(container.querySelectorAll("[data-entity-row]")).toHaveLength(4);
  expect(
    [...container.querySelectorAll("[data-entity-key]")].map((el) =>
      el.getAttribute("data-entity-key"),
    ),
  ).toEqual(expect.arrayContaining(["PK", "UK", "FK"]));
  const relationship = container.querySelector('[data-edge-label="places"]');
  expect(relationship?.getAttribute("data-label-style")).toBe("badge");
  expect(relationship?.querySelector("rect")).toBeTruthy();
  expect(relationship?.textContent).toBe("places");
});
it("renders native activity and deployment diagrams in Markdown without external engines", () => {
  const { container } = render(
    <Markdown
      content={
        "\x60\x60\x60diagram\nactivityDiagram\nstart\n:Process;\nstop\n\x60\x60\x60\n\n\x60\x60\x60diagram\ndeploymentDiagram\ndevice Host {\n artifact App\n}\n\x60\x60\x60"
      }
    />,
  );
  expect(
    container.querySelector(
      'svg[data-diagram-kind="activity"] [data-node-type="action"]',
    ),
  ).toBeTruthy();
  expect(
    container.querySelector(
      'svg[data-diagram-kind="deployment"] [data-group-kind="device"]',
    ),
  ).toBeTruthy();
  expect(container.querySelector('[data-node-type="artifact"]')).toBeTruthy();
});
it("renders native SVG nodes and semantic badges, exposes native ref and supports viewer actions", async () => {
  const source =
    "flowchart TD\nA[Start]-->B{Valid?}\nB-->|Yes|C[Save]\nB-->|No|D[Retry]";
  const ref = createRef<HTMLDivElement>();
  const user = userEvent.setup();
  const { container } = render(
    <Diagram
      ref={ref}
      id="native-diagram"
      source={source}
      title="Validation"
    />,
  );
  expect(ref.current?.id).toBe("native-diagram");
  expect(
    screen.getByRole("img", { name: "Validation" }).tagName.toLowerCase(),
  ).toBe("svg");
  expect(container.querySelector('[data-node-id="B"] path')).toBeTruthy();
  expect(
    container
      .querySelector('[data-edge-label="Yes"]')
      ?.getAttribute("data-tone"),
  ).toBe("success");
  expect(
    container
      .querySelector('[data-edge-label="No"]')
      ?.getAttribute("data-tone"),
  ).toBe("danger");
  await user.click(screen.getByRole("button", { name: "Zoom in" }));
  expect(screen.getByText("125%")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Fit and center" }));
  expect(screen.getByText("100%")).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Reset zoom" })).toBeNull();
  await user.click(screen.getByRole("button", { name: "Source" }));
  expect(container.querySelector("pre")?.textContent).toBe(source);
  await user.click(screen.getByRole("button", { name: "Copy source" }));
  expect(await navigator.clipboard.readText()).toBe(source);
  await user.click(screen.getByRole("button", { name: "Diagram" }));
  expect(screen.getByRole("img", { name: "Validation" })).toBeTruthy();
  const proto = HTMLDialogElement.prototype;
  const original = Object.getOwnPropertyDescriptor(proto, "showModal");
  Object.defineProperty(proto, "showModal", {
    configurable: true,
    value: function (this: HTMLDialogElement) {
      this.open = true;
    },
  });
  try {
    await user.click(screen.getByRole("button", { name: "Expand diagram" }));
    expect(
      within(screen.getByRole("dialog")).getByRole("button", {
        name: "Fit and center",
      }),
    ).toBeTruthy();
    expect(
      within(screen.getByRole("dialog")).queryByRole("button", {
        name: "Reset zoom",
      }),
    ).toBeNull();
    expect(
      within(screen.getByRole("dialog")).getByRole("img", {
        name: "Validation",
      }),
    ).toBeTruthy();
  } finally {
    if (original) Object.defineProperty(proto, "showModal", original);
    else Reflect.deleteProperty(proto, "showModal");
  }
});
it("renders both Markdown fence aliases using the native engine and shows precise syntax errors", () => {
  const source = "flowchart TD\nA-->B";
  const { rerender } = render(
    <Markdown
      content={
        "\x60\x60\x60diagram\n" +
        source +
        "\n\x60\x60\x60\n\n\x60\x60\x60mermaid\n" +
        source +
        "\n\x60\x60\x60"
      }
    />,
  );
  expect(screen.getAllByRole("img", { name: "Diagram" })).toHaveLength(2);
  rerender(<Diagram source={"classDiagram\ninvalid syntax"} />);
  expect(screen.getByRole("note").textContent).toContain("Line 2");
});
it("treats HTML-like node labels as literal text, not executable SVG or HTML", () => {
  const { container } = render(
    <Diagram
      source={
        'flowchart TD\nA["<script>alert(1)</script>"]-->B["<img src=x onerror=alert(1)>"]'
      }
    />,
  );
  expect(
    container.querySelector("script,img,foreignObject,[onerror]"),
  ).toBeNull();
  expect(screen.getByRole("img").textContent).toContain(
    "<script>alert(1)</script>",
  );
});
