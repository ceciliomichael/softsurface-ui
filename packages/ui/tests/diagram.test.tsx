import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { afterEach, expect, it } from "vitest";
import { Diagram, DiagramGallery, Markdown, PieChart } from "../src";
import {
  resolveImageFilename,
  timestampedImageFilename,
} from "../src/components/diagram/DiagramSaveDialog";

afterEach(cleanup);
it("keeps a single fullscreen viewer while navigating valid gallery items", async () => {
  const user = userEvent.setup();
  const proto = HTMLDialogElement.prototype;
  const originalShow = Object.getOwnPropertyDescriptor(proto, "showModal");
  const originalClose = Object.getOwnPropertyDescriptor(proto, "close");
  Object.defineProperty(proto, "showModal", {
    configurable: true,
    value: function (this: HTMLDialogElement) {
      this.open = true;
    },
  });
  Object.defineProperty(proto, "close", {
    configurable: true,
    value: function (this: HTMLDialogElement) {
      this.open = false;
    },
  });
  try {
    const { rerender } = render(
      <DiagramGallery
        imageFilename={(data) => (data.kind ?? "diagram") + "-export"}
      >
        <Diagram
          source={"flowchart TD\nA[Start] --> B[Finish]"}
          title="First"
        />
        <Diagram source="unsupportedDiagram" title="Invalid" />
        <PieChart
          data={[
            { label: "Complete", value: 60 },
            { label: "Pending", value: 40 },
          ]}
          title="Second"
          imageFilename="custom:chart.png"
        />
      </DiagramGallery>,
    );
    await user.click(
      screen.getAllByRole("button", { name: "Expand diagram" })[0],
    );
    const expanded = screen.getByRole("dialog", { name: "First" });
    const navigation = within(expanded).getByRole("navigation", {
      name: "Diagram navigation",
    });
    expect(navigation.textContent).toContain("1 / 2");
    expect(
      (
        within(navigation).getByRole("button", {
          name: "Previous diagram",
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(true);
    const next = within(navigation).getByRole("button", {
      name: "Next diagram",
    });
    expect(next.getAttribute("data-shape")).toBe("circle");
    expect(next.getAttribute("aria-keyshortcuts")).toBe("ArrowRight");
    const canvas = expanded.querySelector<HTMLElement>(
      '[aria-label="Diagram canvas; scroll to pan"]',
    )!;
    canvas.focus();
    await user.keyboard("{ArrowLeft}");
    expect(navigation.textContent).toContain("1 / 2");
    await user.keyboard("{Shift>}{ArrowRight}{/Shift}");
    expect(navigation.textContent).toContain("1 / 2");
    expect(canvas.firstElementChild?.getAttribute("style")).toContain(
      "--ss-diagram-pan-x: -160px",
    );
    await user.keyboard("{ArrowRight}");
    expect(navigation.textContent).toContain("2 / 2");
    await user.keyboard("{ArrowRight}");
    expect(navigation.textContent).toContain("2 / 2");
    await user.keyboard("{ArrowLeft}");
    expect(navigation.textContent).toContain("1 / 2");
    await user.keyboard("{Control>}{ArrowRight}{/Control}");
    expect(navigation.textContent).toContain("1 / 2");
    for (let index = 0; index < 3; index++) {
      await user.click(next);
      expect(screen.getByRole("dialog", { name: "Second" })).toBe(expanded);
      expect(
        within(expanded).getAllByRole("button", { name: "Zoom in" }),
      ).toHaveLength(1);
      expect(expanded.querySelectorAll("svg[data-diagram-kind]")).toHaveLength(
        1,
      );
      expect(
        expanded
          .querySelector("svg[data-diagram-kind]")
          ?.getAttribute("data-diagram-kind"),
      ).toBe("pie");
      expect(navigation.textContent).toContain("2 / 2");
      expect((next as HTMLButtonElement).disabled).toBe(true);
      await user.click(
        within(navigation).getByRole("button", { name: "Previous diagram" }),
      );
      expect(navigation.textContent).toContain("1 / 2");
    }
    await user.click(
      within(expanded).getByRole("button", { name: "Save image" }),
    );
    let dialog = screen.getByRole("dialog", { name: "Save image" });
    let input = within(dialog).getByRole("textbox", {
      name: "File name",
    }) as HTMLInputElement;
    expect(input.value).toBe("");
    expect(input.placeholder).toBe("flowchart-export.png");
    await user.type(input, "discard this");
    await user.keyboard("{ArrowLeft}{ArrowRight}{Shift>}{ArrowLeft}{/Shift}");
    expect(navigation.textContent).toContain("1 / 2");
    expect(input.value).toBe("discard this");
    await user.click(within(dialog).getByRole("button", { name: "Cancel" }));
    expect(screen.queryByRole("dialog", { name: "Save image" })).toBeNull();
    await user.click(next);
    await user.click(
      within(expanded).getByRole("button", { name: "Save image" }),
    );
    dialog = screen.getByRole("dialog", { name: "Save image" });
    input = within(dialog).getByRole("textbox", {
      name: "File name",
    }) as HTMLInputElement;
    expect(input.value).toBe("");
    expect(input.placeholder).toBe("custom-chart.png");
    await user.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await user.click(
      within(expanded).getByRole("button", { name: "Close dialog" }),
    );
    rerender(
      <DiagramGallery>
        <Diagram source={"flowchart TD\nA-->B"} />
      </DiagramGallery>,
    );
    await user.click(screen.getByRole("button", { name: "Expand diagram" }));
    expect(
      screen.queryByRole("navigation", { name: "Diagram navigation" }),
    ).toBeNull();
    const singleCanvas = screen
      .getByRole("dialog")
      .querySelector<HTMLElement>(
        '[aria-label="Diagram canvas; scroll to pan"]',
      )!;
    singleCanvas.focus();
    await user.keyboard("{ArrowRight}");
    expect(singleCanvas.firstElementChild?.getAttribute("style")).toContain(
      "--ss-diagram-pan-x: -40px",
    );
  } finally {
    cleanup();
    if (originalShow) Object.defineProperty(proto, "showModal", originalShow);
    else Reflect.deleteProperty(proto, "showModal");
    if (originalClose) Object.defineProperty(proto, "close", originalClose);
    else Reflect.deleteProperty(proto, "close");
  }
});

it("uses safe timestamped PNG suggestions by default", () => {
  expect(timestampedImageFilename("dfd", new Date(2026, 11, 10, 9, 5, 7))).toBe(
    "20261210_090507_dataflow_diagram.png",
  );
  expect(resolveImageFilename({ nodes: [], edges: [] }, "report.PNG")).toBe(
    "report.png",
  );
  expect(resolveImageFilename({ nodes: [], edges: [] }, "CON")).toBe(
    "_CON.png",
  );
});

it("renders Gane–Sarson shapes and plain directional labels from typed DFD data", () => {
  const { container } = render(
    <Diagram
      data={{
        kind: "dfd",
        level: 1,
        nodes: [
          { id: "A", type: "dfd-external", label: "Customer" },
          {
            id: "P",
            type: "dfd-process",
            number: "1.0",
            label: "Record order",
          },
          { id: "D1", type: "dfd-store", label: "Orders" },
        ],
        edges: [
          { from: "A", to: "P", label: "Order details", end: "arrow" },
          { from: "P", to: "D1", label: "Order record", end: "arrow" },
        ],
      }}
    />,
  );
  expect(container.querySelector('svg[data-diagram-kind="dfd"]')).toBeTruthy();
  expect(
    container
      .querySelector('[data-node-type="dfd-external"] rect')
      ?.getAttribute("rx"),
  ).toBe("0");
  expect(
    container.querySelector('[data-node-type="dfd-process"]')?.textContent,
  ).toContain("1.0");
  expect(
    container
      .querySelector('[data-node-type="dfd-store"] path')
      ?.getAttribute("d"),
  ).toMatch(/^M\d+(?:\.\d+)? 0H0V/);
  expect(
    container
      .querySelector('[data-edge-label="Order details"]')
      ?.getAttribute("data-label-style"),
  ).toBe("plain");
});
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

it("renders custom UML headers, members, ER keys, group colors, and sequence lifelines", () => {
  const source =
    "classDiagram\nclass A {\n+id: UUID\n}\nclass B\nA --> B : calls\nstyle node A fill:#ffffff,header-fill:#225588,member-color:#334455,stroke:#667788\nstyle edge 0 stroke:#336699,color:#225588,stroke-width:2";
  const { container, rerender } = render(<Diagram source={source} />);
  const node = container.querySelector('[data-node-id="A"]')!;
  expect(node.querySelector("[data-node-header]")?.getAttribute("fill")).toBe(
    "#225588",
  );
  expect(
    [...node.querySelectorAll("text")].some((el) => el.style.fill === "#fff"),
  ).toBe(true);
  expect(
    [...node.querySelectorAll("text")].some(
      (el) => el.style.fill === "#334455",
    ),
  ).toBe(true);
  const edge = container.querySelector<SVGPathElement>('[data-edge-from="A"]')!;
  expect(edge.style.stroke).toBe("#336699");
  const markerId = edge.getAttribute("marker-end")?.slice(5, -1);
  if (markerId)
    expect(
      container.querySelector<SVGGElement>('[id="' + markerId + '"] > g')?.style
        .strokeWidth,
    ).toBe("2");
  expect(
    container.querySelector<SVGTextElement>('[data-edge-label="calls"] text')
      ?.style.fill,
  ).toBe("#225588");
  rerender(
    <Diagram
      source={
        "erDiagram\nA {\nUUID id PK\n}\nB {\nUUID id PK\n}\nA ||--o{ B : owns\nstyle node A header-fill:#224466,key-fill:#cceeff,key-color:#113355\nstyle edge 0 label-fill:#eeeeaa,color:#334455"
      }
    />,
  );
  expect(
    container
      .querySelector('[data-node-id="A"] [data-node-header]')
      ?.getAttribute("fill"),
  ).toBe("#224466");
  expect(
    container.querySelector<SVGRectElement>(
      '[data-node-id="A"] [data-entity-key] rect',
    )?.style.fill,
  ).toBe("#cceeff");
  expect(
    container.querySelector<SVGTextElement>(
      '[data-node-id="A"] [data-entity-key] text',
    )?.style.fill,
  ).toBe("#113355");
  expect(
    [
      ...container.querySelectorAll<SVGRectElement>(
        '[data-edge-label="owns"] rect',
      ),
    ].some((el) => el.style.fill === "#eeeeaa"),
  ).toBe(true);
  rerender(
    <Diagram
      source={
        "deploymentDiagram\ndevice Host {\nartifact App\n}\nstyle group Host fill:#eaf0f8,header-fill:#ddeeff,stroke:#445566\nstyle node App fill:#eeffdd"
      }
    />,
  );
  expect(
    container
      .querySelector('[data-group-id="Host"] [data-group-header]')
      ?.getAttribute("fill"),
  ).toBe("#ddeeff");
  expect(
    container.querySelector<SVGPathElement>('[data-group-id="Host"] > path')
      ?.style.fill,
  ).toBe("#eaf0f8");
  rerender(
    <Diagram
      source={
        "sequenceDiagram\nparticipant A\nparticipant B\nA->>B: Call\nstyle node A fill:#ddeeff,lifeline:#336699"
      }
    />,
  );
  expect(
    container.querySelector<SVGPathElement>('[data-lifeline-id="A"]')?.style
      .stroke,
  ).toBe("#336699");
});
