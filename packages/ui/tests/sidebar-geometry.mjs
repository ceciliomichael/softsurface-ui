import assert from "node:assert/strict";
import { withBrowser, pause } from "./browser.mjs";

const url = process.env.DOCS_URL || "http://localhost:3100";
await withBrowser(async ({ send, evaluate, waitFor, escape }) => {
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send("Page.navigate", { url: url + "/#sidebar" });
  const base = ".preview [data-sidebar]";
  const custom =
    '.customization-preview [data-sidebar][aria-label="Custom sidebar"]';
  await waitFor(`!!document.querySelector(${JSON.stringify(custom)})`);
  const evalOn = (selector, fn) =>
    evaluate(
      `(${fn.toString()})(document.querySelector(${JSON.stringify(selector)}))`,
    );
  const click = (selector) =>
    evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
  const measure = (root) => {
    const rows = [
      ...root.querySelectorAll("[data-sidebar-item]:not([inert] *)"),
    ].filter((el) => el.getBoundingClientRect().height > 0);
    return rows.map((el) => {
      const r = el.getBoundingClientRect(),
        icon = el.querySelector("[data-sidebar-icon]"),
        label = el.querySelector("[data-sidebar-label]");
      const box = label.getBoundingClientRect(),
        style = getComputedStyle(label);
      const marker = document.createElement("span");
      marker.style.cssText =
        "display:inline-block;width:0;height:0;padding:0;border:0;margin:0;vertical-align:baseline";
      label.append(marker);
      const baseline = marker.getBoundingClientRect().top;
      marker.remove();
      const ctx = document.createElement("canvas").getContext("2d");
      ctx.font =
        style.fontWeight + " " + style.fontSize + " " + style.fontFamily;
      const m = ctx.measureText(label.textContent);
      const center = (r) => (r.top + r.bottom) / 2;
      return {
        label: label.textContent,
        width: r.width,
        height: r.height,
        x: r.x,
        iconX: icon?.getBoundingClientRect().x,
        iconWidth: icon?.getBoundingClientRect().width,
        iconOffset: icon
          ? center(icon.getBoundingClientRect()) - center(r)
          : null,
        labelOffset: center(box) - center(r),
        ink:
          baseline -
          center(r) +
          (m.actualBoundingBoxDescent - m.actualBoundingBoxAscent) / 2,
        clipping: Math.max(
          0,
          Math.max(box.top, r.top) - baseline + m.actualBoundingBoxAscent,
          baseline -
            Math.min(box.bottom, r.bottom) +
            m.actualBoundingBoxDescent,
        ),
      };
    });
  };
  for (const font of [
    "system-ui",
    "var(--font-geist-sans)",
    "var(--font-inter)",
    '"Segoe UI"',
    "Arial",
  ]) {
    await evaluate(
      `document.documentElement.style.setProperty('--ss-font',${JSON.stringify(font)});document.fonts.ready`,
    );
    const rows = await evalOn(base, measure);
    for (const row of rows) {
      assert.ok(row.clipping <= 1, JSON.stringify({ font, row }));
      assert.ok(Math.abs(row.ink) <= 2.5, JSON.stringify({ font, row }));
      if (row.iconOffset !== null)
        assert.ok(
          Math.abs(row.iconOffset) < 0.8,
          JSON.stringify({ font, row }),
        );
    }
  }
  const original = await evalOn(base, measure);
  const badge = await evalOn(base, (root) => {
    const b = root.querySelector('[data-count="true"]'),
      r = b.getBoundingClientRect();
    return {
      w: r.width,
      h: r.height,
      radius: parseFloat(getComputedStyle(b).borderRadius),
    };
  });
  assert.equal(badge.w, badge.h);
  assert.ok(badge.radius >= badge.w / 2);
  await click(base + " [data-sidebar-toggle]:not([inert] *)");
  await pause(350);
  const collapsed = await evalOn(base, measure);
  const sidebarWidth = await evalOn(
    base,
    (root) => root.getBoundingClientRect().width,
  );
  assert.equal(sidebarWidth, 56);
  for (const row of collapsed.filter((row) => row.iconWidth)) {
    assert.ok(Math.abs(row.width - row.height) <= 1, JSON.stringify(row));
    const before = original.find((old) => old.label === row.label);
    if (before)
      assert.ok(
        Math.abs(before.iconWidth - row.iconWidth) <= 1 &&
          Math.abs(before.iconX - row.iconX) <= 1,
        JSON.stringify({ before, row }),
      );
  }
  await click(base + " [data-sidebar-toggle]:not([inert] *)");
  await pause(350);
  // Toggle grouping and icons off independently in the interactive docs.
  for (const name of ["Groups", "Item icons"]) {
    await click(`.customization-preview input[aria-label="${name}"]`).catch(
      async () => {
        await evaluate(
          `[...document.querySelectorAll('.customization-preview label')].find(el=>el.textContent.trim()===${JSON.stringify(name)}).querySelector('input').click()`,
        );
      },
    );
  }
  assert.equal(
    await evalOn(
      custom,
      (root) => root.querySelectorAll("[data-sidebar-group]").length,
    ),
    0,
  );
  assert.equal(
    await evalOn(
      custom,
      (root) => root.querySelectorAll("[data-sidebar-icon]").length,
    ),
    0,
  );
  const plain = await evalOn(custom, measure);
  assert.ok(plain.length >= 8);
  for (const row of plain.filter((row) => row.label !== "Alex Morgan"))
    assert.ok(row.clipping <= 1, JSON.stringify(row));
  assert.ok(
    await evaluate("!!document.querySelector('.sidebar[data-sidebar] nav')"),
  );
  // Text-only items must not inherit the narrow icon-centering inset.
  for (const selector of [custom, ".sidebar[data-sidebar]"]) {
    const insets = await evalOn(selector, (root) =>
      [...root.querySelectorAll('[data-sidebar-item][data-rail="false"][data-has-icon="false"]:not([inert] *)')]
        .filter((item) => item.getBoundingClientRect().height > 0)
        .map((item) => {
          const inner = getComputedStyle(item.firstElementChild);
          return [parseFloat(inner.paddingLeft), parseFloat(inner.paddingRight)];
        }),
    );
    assert.ok(insets.length > 0, selector);
    for (const [left, right] of insets) {
      assert.equal(left, 12);
      assert.equal(right, 12);
    }
  }
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await pause(200);
  assert.ok(
    await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),
  );
  await evaluate(
    "[...document.querySelectorAll('.customization-preview button')].find(b=>b.textContent==='Open mobile sidebar').click()",
  );
  await waitFor("!!document.querySelector('dialog[open] [data-sidebar]')");
  await escape();
  await waitFor("!document.querySelector('dialog[open]')");
  console.log(
    "Sidebar: five-font glyph clearance, icon alignment, circular count, icon rail, optional grouping/icons, docs adoption and mobile drawer passed.",
  );
});
