// Verify the actual docs components in Chrome, including container responsiveness.
import assert from "node:assert/strict";
import { withBrowser, pause } from "./browser.mjs";

const url = process.env.DOCS_URL || "http://localhost:3100";

await withBrowser(async ({ send, evaluate, waitFor, click }) => {
  const resize = async (width) => {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await pause(150);
  };
  const press = async (key, code, windowsVirtualKeyCode, modifiers = 0) => {
    for (const type of ["keyDown", "keyUp"]) {
      await send("Input.dispatchKeyEvent", {
        type,
        key,
        code,
        windowsVirtualKeyCode,
        modifiers,
        ...(type === "keyDown" && (key === "Enter" || key === " ")
          ? { text: key === "Enter" ? "\r" : " " }
          : {}),
      });
    }
    await pause(40);
  };
  const centerClick = async (selector) => {
    await evaluate(
      `document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center',inline:'nearest',behavior:'instant'})`,
    );
    await pause(150);
    await click(selector);
  };
  const selectOption = async (trigger, value) => {
    await centerClick(trigger);
    const option = `(() => { const id = document.querySelector(${JSON.stringify(trigger)}).getAttribute('aria-controls'); return [...(document.getElementById(id)?.querySelectorAll('[role=option]') ?? [])].find(el => el.querySelector('[title]')?.title === ${JSON.stringify(value)}); })()`;
    await waitFor(`!!${option}`, trigger + " option " + value);
    await evaluate(`${option}.click()`);
    await waitFor(
      `document.querySelector(${JSON.stringify(trigger)}).getAttribute('aria-expanded') === 'false'`,
    );
  };
  const base = '.preview [aria-label="Setup workflow"]';
  const custom = '.customization-preview [aria-label="Workflow preview"]';
  const baseButton = base + " button";
  const customButton = custom + " button";
  const measureConnectors = (selector) =>
    evaluate(`(() => {
    const root = document.querySelector(${JSON.stringify(selector)});
    const list = root.querySelector('ol');
    const items = [...list.children];
    const vertical = getComputedStyle(list).flexDirection === 'column';
    const rtl = getComputedStyle(list).direction === 'rtl';
    const inline = ['card', 'ghost'].includes(root.dataset.variant);
    const start = r => vertical ? r.top : rtl ? -r.right : r.left;
    const end = r => vertical ? r.bottom : rtl ? -r.left : r.right;
    return items.slice(0, -1).map((item, index) => {
      const step = item.firstElementChild;
      const next = items[index + 1].firstElementChild;
      const style = getComputedStyle(item, '::after');
      const from = (vertical || inline ? step : step.firstElementChild).getBoundingClientRect();
      const to = (vertical || inline ? next : next.firstElementChild).getBoundingClientRect();
      const itemRect = item.getBoundingClientRect();
      const lineStart = style.position === 'static'
        ? end(from) + parseFloat(style.marginInlineStart)
        : start(itemRect) + parseFloat(vertical ? style.top : style.insetInlineStart);
      const lineEnd = lineStart + parseFloat(vertical ? style.height : style.width);
      return { startGap: lineStart - end(from), endGap: start(to) - lineEnd,
        lineSize: lineEnd-lineStart, stepWidth: step.getBoundingClientRect().width,
        trackWidth: itemRect.width, centerDifference: vertical || inline ? 0 : Math.abs(itemRect.top + parseFloat(style.top) + parseFloat(style.height)/2 - (from.top+from.bottom)/2) };
    });
  })()`);
  const checkConnectors = async (selector, expectedGap) => {
    const lines = await measureConnectors(selector);
    assert.ok(lines.length > 0);
    for (const line of lines) {
      assert.ok(
        Math.abs(line.startGap - expectedGap) <= 1,
        JSON.stringify(line),
      );
      assert.ok(Math.abs(line.endGap - expectedGap) <= 1, JSON.stringify(line));
      assert.ok(
        line.lineSize > 0 && line.centerDifference <= 1,
        JSON.stringify(line),
      );
    }
    return lines;
  };
  const toggleConnectors = async () => {
    await evaluate(
      `[...document.querySelectorAll('.customization-preview label')].find(el => el.textContent.trim() === "Connectors").querySelector('input').click()`,
    );
  };
  const styleOf = (selector) =>
    evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    const cs = getComputedStyle(el);
    return { background: cs.backgroundColor, border: cs.border, shadow: cs.boxShadow,
      outline: cs.outlineStyle, decoration: cs.textDecorationLine, height: el.getBoundingClientRect().height };
  })()`);
  const stable = ({ background, ...style }) => style;
  const theme = async (value) => {
    await evaluate(
      "document.documentElement.dataset.theme=" + JSON.stringify(value),
    );
    await pause(100);
  };
  const measureStepper = (selector) =>
    evaluate(`(() => {
    const root = document.querySelector(${JSON.stringify(selector)});
    const list = root.querySelector("ol");
    const items = [...list.children];
    const item = items[1];
    const button = item.firstElementChild;
    const [indicator, content] = button.children;
    const rect = el => el.getBoundingClientRect();
    return { direction: getComputedStyle(list).flexDirection,
      overflow: list.scrollWidth - list.clientWidth,
      indicatorWidth: rect(indicator).width,
      indicatorHeight: rect(indicator).height,
      centerDifference: Math.abs((rect(indicator).top + rect(indicator).bottom - rect(content).top - rect(content).bottom) / 2),
      connector: getComputedStyle(items[0], "::after").content,
      current: root.querySelector('[aria-current="step"]')?.textContent,
      pageOverflow: document.documentElement.scrollWidth - innerWidth };
  })()`);

  await resize(1440);
  await send("Page.navigate", { url: url + "/#stepper" });
  await waitFor(
    `!!document.querySelector(${JSON.stringify(customButton)})`,
    "Stepper documentation",
  );
  for (const value of ["light", "dark"]) {
    await theme(value);
    const horizontal = await measureStepper(base);
    assert.equal(horizontal.direction, "row", JSON.stringify(horizontal));
    assert.equal(horizontal.indicatorWidth, horizontal.indicatorHeight);
    assert.equal(horizontal.connector, '""');
    assert.ok(horizontal.current.includes("Details"));
    const lines = await checkConnectors(base, 8);
    assert.ok(
      lines[0].stepWidth < lines[0].trackWidth - 24,
      JSON.stringify(lines[0]),
    );
    const vertical = await measureStepper(custom);
    assert.equal(vertical.direction, "column");
    assert.ok(vertical.centerDifference <= 1, JSON.stringify(vertical));
    assert.equal(vertical.indicatorWidth, 22);
    assert.equal(vertical.indicatorHeight, 22);
    assert.equal(vertical.connector, "none");
    assert.ok(vertical.overflow <= 1);

    // The variant changes through the real documentation controls.
    for (const variant of ["default", "ghost", "connected", "card"]) {
      await selectOption("#stepper-variant", variant);
      await waitFor(
        `document.querySelector(${JSON.stringify(custom)}).dataset.variant === ${JSON.stringify(variant)}`,
      );
      const measured = await measureStepper(custom);
      assert.ok(
        measured.centerDifference <= 1,
        variant + " " + JSON.stringify(measured),
      );
      assert.ok(measured.overflow <= 1, variant);
    }
    // Inline surfaces and their connectors are independently sized. Check
    // the actual gap at each edge rather than relying on the CSS formula.
    await selectOption("#stepper-orientation", "horizontal");
    await toggleConnectors();
    for (const variant of ["card", "ghost", "default", "connected"]) {
      await selectOption("#stepper-variant", variant);
      await waitFor(
        `document.querySelector(${JSON.stringify(custom)}).dataset.variant === ${JSON.stringify(variant)}`,
      );
      await checkConnectors(custom, 6);
      await evaluate(
        `document.querySelector(${JSON.stringify(custom)}).dir='rtl'`,
      );
      await checkConnectors(custom, 6);
      await evaluate(
        `document.querySelector(${JSON.stringify(custom)}).removeAttribute('dir')`,
      );
    }
    await selectOption("#stepper-orientation", "vertical");
    await checkConnectors(custom, 6);
    await toggleConnectors();
    await selectOption("#stepper-variant", "card");
  }

  // Pointer and modifier-only keys cannot introduce focus decorations.
  await centerClick(baseButton);
  await pause(200);
  const pointer = await styleOf(baseButton);
  assert.equal(pointer.background, "rgba(0, 0, 0, 0)");
  await press("Shift", "ShiftLeft", 16, 8);
  await press("Control", "ControlLeft", 17, 2);
  await press(" ", "Space", 32);
  const pointerAfter = await styleOf(baseButton);
  assert.deepEqual(stable(pointerAfter), stable(pointer));
  assert.equal(pointerAfter.outline, "none");
  assert.equal(pointerAfter.decoration, "none");
  await press("ArrowRight", "ArrowRight", 39);
  const focused = await evaluate("document.activeElement.textContent");
  assert.ok(focused.includes("Details"));
  assert.ok((await measureStepper(base)).current.includes("Account"));
  await press("Enter", "Enter", 13);
  assert.ok((await measureStepper(base)).current.includes("Details"));
  await press("ArrowRight", "ArrowRight", 39);
  assert.ok(
    (await evaluate("document.activeElement.textContent")).includes("Account"),
  );
  await send("Emulation.setEmulatedMedia", {
    features: [{ name: "forced-colors", value: "active" }],
  });
  assert.equal((await styleOf(baseButton)).outline, "solid");
  await send("Emulation.setEmulatedMedia", { features: [] });

  // A bounded narrow container stacks even on desktop, and the arrow axis follows.
  await evaluate(
    `document.querySelector(${JSON.stringify(base)}).style.maxWidth="300px"`,
  );
  await pause(100);
  assert.equal((await measureStepper(base)).direction, "column");
  await checkConnectors(base, 8);
  await centerClick(baseButton);
  await press("ArrowDown", "ArrowDown", 40);
  assert.ok(
    (await evaluate("document.activeElement.textContent")).includes("Details"),
  );
  await evaluate(
    `document.querySelector(${JSON.stringify(base)}).style.maxWidth=""`,
  );
  await resize(390);
  for (const selector of [base, custom]) {
    const result = await measureStepper(selector);
    assert.equal(result.direction, "column");
    assert.ok(
      result.overflow <= 1 && result.pageOverflow <= 1,
      JSON.stringify(result),
    );
    assert.ok(result.centerDifference <= 1, JSON.stringify(result));
  }

  await resize(1440);
  await evaluate("location.hash='#button'");
  await waitFor(
    "document.querySelector('.content h1')?.textContent==='Button' && !!document.querySelector('.customization-preview #button-align')",
  );
  for (const value of ["light", "dark"]) {
    await theme(value);
    const result = await evaluate(`(() => {
      const buttons = [...document.querySelectorAll('.preview button')];
      const height = name => buttons.find(b => b.textContent === name).getBoundingClientRect().height;
      const button = [...document.querySelectorAll('.customization-preview button')].find(b => b.textContent.startsWith('General settings'));
      button.style.width = "180px";
      const [leading, content, trailing] = button.children;
      const [label, description] = content.children;
      const center = el => { const r = el.getBoundingClientRect(); return (r.top+r.bottom)/2; };
      return { heights: [height('Small'),height('Medium'),height('Large')],
        height: button.getBoundingClientRect().height,
        iconAlignment: [Math.abs(center(leading)-center(content)), Math.abs(center(trailing)-center(content))],
        descriptionHeight: description.getBoundingClientRect().height,
        descriptionLine: parseFloat(getComputedStyle(description).lineHeight),
        wrap: getComputedStyle(description).whiteSpace,
        alignment: getComputedStyle(label).textAlign,
        overflow: button.scrollWidth-button.clientWidth };
    })()`);
    assert.deepEqual(result.heights, [30, 36, 44]);
    assert.ok(result.height > 44, JSON.stringify(result));
    assert.ok(
      result.iconAlignment.every((n) => n <= 1),
      JSON.stringify(result),
    );
    assert.ok(
      result.descriptionHeight > result.descriptionLine,
      JSON.stringify(result),
    );
    assert.equal(result.wrap, "normal");
    assert.equal(result.alignment, "start");
    assert.ok(result.overflow <= 1);
  }
  // Toggle wrapping and alignment via the documentation example.
  await evaluate(
    `[...document.querySelectorAll('.customization-preview label')].find(el => el.textContent.trim() === "Wrap text").querySelector('input').click()`,
  );
  const describe = () =>
    evaluate(`(() => {
    const button = [...document.querySelectorAll('.customization-preview button')].find(b => b.textContent.startsWith('General settings'));
    const description = button.children[1].children[1];
    const cs = getComputedStyle(description);
    return { wrap: cs.whiteSpace, ellipsis: cs.textOverflow, overflow: description.scrollWidth > description.clientWidth, alignment: cs.textAlign };
  })()`);
  await waitFor(
    `![...document.querySelectorAll('.customization-preview label')].find(el => el.textContent.trim() === "Wrap text").querySelector('input').checked`,
  );
  const truncated = await describe();
  assert.equal(truncated.wrap, "nowrap");
  assert.equal(truncated.ellipsis, "ellipsis");
  assert.equal(truncated.overflow, true);
  for (const alignment of ["center", "end"]) {
    await selectOption("#button-align", alignment);
    await pause(100);
    assert.equal((await describe()).alignment, alignment);
  }
  await resize(390);
  assert.ok(
    await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),
  );
  console.log(
    "Stepper variants, keyboard/forced-colors focus, narrow layouts and descriptive Button geometry passed in Chrome.",
  );
});
