// Run with the docs server available at DOCS_URL (default http://localhost:3100).
import assert from "node:assert/strict";
import { withBrowser } from "./browser.mjs";

const cases = [
  {
    page: "sidebar",
    selector:
      ".preview [data-sidebar-item]:not([inert] *), .preview [data-sidebar-brand]:not([inert] *)",
    label: "[data-sidebar-label], [data-sidebar-brand-label]",
    icon: "[data-sidebar-icon], [data-sidebar-brand-icon]",
  },
  {
    page: "button",
    selector: ".preview button",
    label: "span[title]",
    sizes: [30, 36, 44],
  },
  {
    page: "icon-button",
    selector: ".preview button",
    icon: "svg",
    sizes: [36],
  },
  {
    page: "input",
    selector: ".preview input:not([type=hidden])",
    native: true,
    sizes: [36],
  },
  { page: "textarea", selector: ".preview textarea", native: true },
  { page: "select", selector: ".preview select", native: true, sizes: [36] },
  {
    page: "number-input",
    selector: ".preview input[type=number]",
    native: true,
    sizes: [36],
  },
  {
    page: "dropdown",
    selector: ".preview button[aria-haspopup=listbox]",
    label: "span[title]",
    icon: "svg",
    sizes: [36],
  },
  {
    page: "dropdown-menu",
    selector: ".preview button[aria-haspopup=menu]",
    label: "span[title]",
    icon: "svg",
    sizes: [36],
  },
  {
    page: "toggle",
    selector: ".preview button[aria-pressed]",
    label: "span[title]",
    icon: "svg",
    sizes: [36],
  },
  {
    page: "toggle-group",
    selector: ".preview button",
    label: "span[title]",
    icon: "svg",
  },
  {
    page: "button-group",
    selector: ".preview button",
    label: "span[title]",
    icon: "svg",
  },
  { page: "tabs", selector: ".preview [role=tab]", label: "span", sizes: [30] },
  {
    page: "checkbox",
    selector: ".preview label:has(input[type=checkbox])",
    label: ":scope > span:last-child",
    icon: "input[type=checkbox]",
  },
  {
    page: "radio-group",
    selector: ".preview label:has(input[type=radio])",
    label: ":scope > span",
    icon: "input",
  },
  {
    page: "switch",
    selector: ".preview span:has(>button[role=switch])",
    label: "label",
    icon: "button",
    sizes: [24],
  },
  {
    page: "accordion",
    selector: ".preview button[aria-expanded]",
    label: "span[title]",
    icon: "svg",
  },
  {
    page: "badge",
    selector: ".preview span:has(>span[title])",
    label: "span[title]",
  },
  {
    page: "breadcrumb",
    selector: ".preview nav li",
    label: "a,span",
    icon: "svg",
  },
  {
    page: "avatar",
    selector: ".preview [role=img]",
    label: "span",
    sizes: [28, 36, 48],
  },
  {
    page: "alert",
    selector: ".preview strong",
    label: ":scope > span:last-child",
  },
  {
    page: "pagination",
    selector: ".preview button",
    label: "span",
    sizes: [30],
  },
  {
    page: "questionnaire",
    selector: ".preview label:has(input[type=checkbox],input[type=radio])",
    label: ":scope > span:last-child",
    icon: "input",
  },
];

const fonts = [
  "system-ui",
  "var(--font-geist-sans)",
  "var(--font-inter)",
  '"Segoe UI"',
  "Arial",
];

function measure(test, zoom) {
  const center = (rect) => (rect.top + rect.bottom) / 2;
  return [...document.querySelectorAll(test.selector)]
    .filter((el) => el.getBoundingClientRect().height > 0)
    .map((el) => {
      const rect = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      const label = test.label ? el.querySelector(test.label) : null;
      const icon = test.icon
        ? el.querySelector(test.icon)
        : test.native
          ? el.parentElement.querySelector("svg")
          : el.querySelector("svg");
      const result = {
        text:
          label?.textContent?.trim() ||
          el.getAttribute("aria-label") ||
          el.innerText ||
          el.value,
        height: rect.height / zoom,
        width: rect.width / zoom,
        font: style.fontFamily,
        iconOffset: icon
          ? (center(icon.getBoundingClientRect()) - center(rect)) / zoom
          : undefined,
        lineHeight: style.lineHeight,
      };
      if (label?.textContent.trim()) {
        const range = document.createRange();
        range.selectNodeContents(label);
        const lines = range.getClientRects();
        result.wrap = lines.length > 1;
        const labelStyle = getComputedStyle(label);
        result.compact = labelStyle.textBoxTrim;
        result.labelOffset =
          (center(label.getBoundingClientRect()) - center(rect)) / zoom;
        if (!result.wrap) {
          const marker = document.createElement("span");
          marker.style.cssText =
            "display:inline-block;width:0;height:0;padding:0;border:0;margin:0;vertical-align:baseline;";
          label.append(marker);
          const baseline = marker.getBoundingClientRect().top;
          const canvas = document.createElement("canvas").getContext("2d");
          canvas.font =
            labelStyle.fontWeight +
            " " +
            labelStyle.fontSize +
            " " +
            labelStyle.fontFamily;
          const m = canvas.measureText(result.text);
          result.inkOffset =
            (baseline - center(rect)) / zoom +
            (m.actualBoundingBoxDescent - m.actualBoundingBoxAscent) / 2;
          const box = label.getBoundingClientRect();
          result.clipping = Math.max(
            0,
            (box.top - baseline) / zoom + m.actualBoundingBoxAscent,
            (baseline - box.bottom) / zoom + m.actualBoundingBoxDescent,
          );
          marker.remove();
        }
      }
      return result;
    });
}

await withBrowser(async ({ send, evaluate, waitFor }) => {
  const url = (process.env.DOCS_URL || "http://localhost:3100/").split("#")[0];
  await send("Page.navigate", { url: url + "#button" });
  await waitFor(
    "!!document.querySelector('.preview button')",
    "documentation preview",
  );
  // Ensure this is the new documentation, not an old process on the same port.
  await waitFor(
    "!!document.querySelector('[aria-label=\"Preview font\"]')",
    "font selector",
  );
  assert.equal(
    await evaluate("CSS.supports('text-box','trim-both cap alphabetic')"),
    true,
  );
  await evaluate(
    "document.documentElement.style.setProperty('--ss-motion','0ms')",
  );
  let count = 0,
    maxInk = 0;
  for (const test of cases) {
    await evaluate("location.hash=" + JSON.stringify(test.page));
    await waitFor(
      "location.pathname===" +
        JSON.stringify("/docs/components/" + test.page) +
        " && document.querySelector('.content h1')?.textContent.toLowerCase().replaceAll(' ','-')===" +
        JSON.stringify(test.page) +
        " && !!document.querySelector(" +
        JSON.stringify(test.selector) +
        ")",
      test.page,
    );
    for (const font of fonts) {
      for (const [theme, zoom] of [
        ["light", 1],
        ["dark", 1.25],
        ["light", 1.5],
      ]) {
        await evaluate(
          "document.documentElement.dataset.theme=" +
            JSON.stringify(theme) +
            ";document.documentElement.style.setProperty('--ss-font'," +
            JSON.stringify(font) +
            ");document.querySelector('.preview').style.zoom=" +
            JSON.stringify(String(zoom)) +
            ";document.fonts.ready",
        );
        const rows = await evaluate(
          "(" +
            measure.toString() +
            ")(" +
            JSON.stringify(test) +
            "," +
            zoom +
            ")",
        );
        assert.ok(rows.length, test.page);
        for (const row of rows) {
          const context = JSON.stringify({
            page: test.page,
            font,
            theme,
            zoom,
            row,
          });
          if (test.sizes && !row.wrap)
            assert.ok(
              test.sizes.some((h) => Math.abs(row.height - h) < 0.6),
              context,
            );
          if (row.labelOffset !== undefined)
            assert.ok(Math.abs(row.labelOffset) < 0.8, context);
          if (test.page === "pagination" && /^\d+$/.test(row.text))
            assert.ok(Math.abs(row.width - row.height) < 0.6, context);
          if (row.iconOffset !== undefined)
            assert.ok(Math.abs(row.iconOffset) < 0.8, context);
          if (row.inkOffset !== undefined) {
            maxInk = Math.max(maxInk, Math.abs(row.inkOffset));
            assert.equal(row.compact, "trim-both", context);
            assert.ok(Math.abs(row.inkOffset) <= 2.5, context);
            assert.ok(row.clipping <= 1, context);
          }
          count++;
        }
      }
    }
    console.log("PASS", test.page, "5 fonts / 3 theme-zoom settings");
  }
  // Also visit the remaining documentation previews, verifying canonical rendering.
  const ids = await evaluate(
    "[...document.querySelectorAll('.sidebar nav a[data-doc-component]')].map(a=>a.dataset.docPage)",
  );
  const remaining = [
    "range-slider",
    "calendar",
    "date-picker",
    "date-range-picker",
    "time-picker",
    "date-time-picker",
    "card",
    "table",
    "dialog",
    "tooltip",
    "drawer",
    "alert-dialog",
    "popover",
    "toast",
    "empty-state",
    "progress",
    "slider",
    "form-field",
    "separator",
    "skeleton",
    "spinner",
    "find-replace",
    "code-editor",
  ];
  for (const page of remaining) {
    assert.ok(ids.includes(page), page);
    await evaluate("location.hash=" + JSON.stringify(page));
    await waitFor(
      "document.querySelector('.content h1')?.textContent.toLowerCase().replaceAll(' ','-')===" +
        JSON.stringify(page) +
        " && !!document.querySelector('.preview')",
      page,
    );
    assert.ok(
      await evaluate("document.querySelector('.preview').childElementCount>0"),
      page,
    );
  }
  assert.equal(cases.length + remaining.length, 46);
  console.log(
    "All 46 documentation previews visited; " +
      count +
      " geometry measurements; maximum single-line ink offset " +
      maxInk.toFixed(2) +
      " CSS px.",
  );
});
