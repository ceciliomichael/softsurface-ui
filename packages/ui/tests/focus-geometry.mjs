// Audit actual documentation components, including nested focusable elements.
// The browser's native focus-visible state can change after pointer + Shift,
// but the visual policy must remain pointer until navigation is intentional.
import assert from "node:assert/strict";
import { withBrowser, pause } from "./browser.mjs";

const url = process.env.DOCS_URL || "http://localhost:3100";
const pages = [
  "button",
  "icon-button",
  "toggle",
  "toggle-group",
  "button-group",
  "dropdown-menu",
  "input",
  "textarea",
  "dropdown",
  "switch",
  "color-picker",
  "range-slider",
  "select",
  "questionnaire",
  "checkbox",
  "radio-group",
  "slider",
  "number-input",
  "form-field",
  "calendar",
  "date-picker",
  "date-range-picker",
  "time-picker",
  "date-time-picker",
  "tabs",
  "stepper",
  "sidebar",
  "find-replace",
  "breadcrumb",
  "pagination",
  "resizable",
  "accordion",
  "toast",
  "dialog",
  "tooltip",
  "command-palette",
  "popover",
  "drawer",
  "alert-dialog",
  "markdown",
  "markdown-heading",
  "markdown-list",
  "code-block",
  "markdown-table",
  "markdown-image",
  "file-attachment",
  "markdown-video",
  "markdown-tabs",
  "file-tree",
  "markdown-details",
  "component-preview",
  "table-of-contents",
  "diagram",
  "gantt-chart",
  "pie-chart",
  "xy-chart",
];

await withBrowser(async ({ send, evaluate, waitFor, click, escape }) => {
  await send("Page.navigate", { url: url + "/#button" });
  await waitFor("!!document.querySelector('.preview button')");
  const press = async (key, code, windowsVirtualKeyCode, modifiers = 0) => {
    await send("Input.dispatchKeyEvent", {
      type: "keyDown",
      key,
      code,
      windowsVirtualKeyCode,
      modifiers,
    });
    await send("Input.dispatchKeyEvent", {
      type: "keyUp",
      key,
      code,
      windowsVirtualKeyCode,
    });
  };
  const pointerMode = async () => {
    await evaluate("document.activeElement?.blur()");
    // A real pointer event is required to exercise browser focus heuristics.
    for (const type of ["mousePressed", "mouseReleased"])
      await send("Input.dispatchMouseEvent", {
        type,
        x: 2,
        y: 2,
        button: "left",
        clickCount: 1,
      });
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 2, y: 2 });
    assert.equal(
      await evaluate("document.documentElement.dataset.ssInput"),
      "pointer",
    );
  };
  const collect = `(()=>{
    const candidates=[...document.querySelectorAll('.preview, .customization-preview')].flatMap(root=>[...root.querySelectorAll('button,input,textarea,select,a[href],[tabindex],summary,video[controls],audio[controls]')]);
    const visible=candidates.filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility==='visible'&&!e.disabled&&e.getAttribute('aria-disabled')!=='true'&&e.tabIndex>=0&&e.type!=='hidden');
    const seen=new Set();
    window.focusTargets=visible.filter(e=>{
      const signature=[e.tagName,e.getAttribute('class'),e.getAttribute('type'),e.getAttribute('role'),e.getAttribute('aria-selected'),e.getAttribute('aria-checked'),e.getAttribute('aria-pressed'),e.getAttribute('aria-invalid'),e.getAttribute('data-variant'),e.checked,e.readOnly].join('|');
      if(seen.has(signature))return false;
      seen.add(signature);return true;
    }).slice(0,16);
    return window.focusTargets.map(e=>[e.tagName,e.getAttribute('aria-label')||e.textContent?.trim().slice(0,40)||e.type].join(' '));
  })()`;
  const snapshot = (index) =>
    evaluate(`(()=>{
    const e=window.focusTargets[${index}],scope=e.closest('label')||e;
    const inspect=(node,pseudo)=>{
      const s=getComputedStyle(node,pseudo);
      return {outline:s.outlineStyle,outlineWidth:s.outlineWidth,shadow:s.boxShadow,border:s.border,
        radius:s.borderRadius,font:s.font,decoration:s.textDecorationLine,thickness:s.textDecorationThickness,
        offset:s.textUnderlineOffset,background:s.backgroundColor,fill:s.fill,opacity:s.opacity,
        content:pseudo?s.content:null,width:pseudo?s.width:node.getBoundingClientRect().width,
        height:pseudo?s.height:node.getBoundingClientRect().height};
    };
    return [scope,...scope.querySelectorAll('*')].flatMap(node=>{
      const result=[inspect(node)];
      for(const pseudo of ['::before','::after']){
        const style=inspect(node,pseudo);
        if(style.content!=='none'&&style.content!=='normal')result.push(style);
      }
      return result;
    });
  })()`);
  let checks = 0;
  const visited = [];
  for (const theme of ["light", "dark"]) {
    await evaluate(
      "document.documentElement.dataset.theme=" + JSON.stringify(theme),
    );
    for (const page of pages) {
      await evaluate("location.hash=" + JSON.stringify(page));
      await waitFor(
        "document.querySelector('.content h1')?.textContent.toLowerCase().replaceAll(' ','-')===" +
          JSON.stringify(page) +
          " && !!document.querySelector('.preview')",
        page,
      );
      await evaluate(
        "document.documentElement.style.setProperty('--ss-motion','0ms')",
      );
      await pause(40);
      const targets = await evaluate(collect);
      if (!targets.length) continue;
      if (theme === "light") visited.push(page);
      for (let index = 0; index < targets.length; index++) {
        await pointerMode();
        const exists = await evaluate(
          `window.focusTargets[${index}].isConnected`,
        );
        if (!exists) continue;
        await evaluate(
          `window.focusTargets[${index}].focus({preventScroll:true})`,
        );
        const focused = await evaluate(
          `document.activeElement===window.focusTargets[${index}]`,
        );
        if (!focused) continue;
        await pause(30);
        const before = await snapshot(index);
        await press("Shift", "ShiftLeft", 16, 8);
        await press("Control", "ControlLeft", 17, 2);
        await press("Alt", "AltLeft", 18, 1);
        await press("Meta", "MetaLeft", 91, 4);
        assert.equal(
          await evaluate("document.documentElement.dataset.ssInput"),
          "pointer",
          theme + " " + page + " " + targets[index],
        );
        await pause(30);
        const after = await snapshot(index);
        assert.deepEqual(
          after,
          before,
          theme + " " + page + " " + targets[index] + " modifier focus paint",
        );
        // No focus-only outline. A pressed color swatch retains its intentional
        // selection outline; the snapshot comparison above covers that case.
        if (
          await evaluate(
            `window.focusTargets[${index}].getAttribute('aria-pressed')!=='true'`,
          )
        )
          assert.equal(
            after[0].outline,
            "none",
            theme + " " + page + " " + targets[index],
          );
        checks++;
      }
    }
  }

  // Check genuine Tab navigation on an actual Button, including its theme
  // tint and the native high-contrast fallback.
  await evaluate("location.hash='#button'");
  await waitFor(
    "document.querySelector('.content h1')?.textContent==='Button'&&!!document.querySelector('.preview button')",
  );
  await pointerMode();
  const button = ".preview button:not(:disabled)";
  const readButton = () =>
    evaluate(
      `(()=>{const e=document.querySelector(${JSON.stringify(button)}),s=getComputedStyle(e);return {background:s.backgroundColor,border:s.border,shadow:s.boxShadow,font:s.font,outline:s.outlineStyle,visible:e.matches(':focus-visible')}})()`,
    );
  await evaluate(
    `document.querySelector(${JSON.stringify(button)}).focus({preventScroll:true})`,
  );
  const pointer = await readButton();
  await press(" ", "Space", 32);
  await pause(100);
  assert.equal(
    await evaluate("document.documentElement.dataset.ssInput"),
    "pointer",
  );
  const afterSpace = await readButton();
  for (const field of ["background", "border", "shadow", "font", "outline"])
    assert.equal(
      afterSpace[field],
      pointer[field],
      "Space activation: " + field,
    );
  await press("Tab", "Tab", 9);
  assert.equal(
    await evaluate("document.documentElement.dataset.ssInput"),
    "keyboard",
  );
  await evaluate(
    `document.querySelector(${JSON.stringify(button)}).focus({preventScroll:true})`,
  );
  await pause(60);
  const keyboard = await readButton();
  assert.ok(
    keyboard.visible && keyboard.background !== pointer.background,
    JSON.stringify({ pointer, keyboard }),
  );
  for (const field of ["border", "shadow", "font", "outline"])
    assert.equal(keyboard[field], pointer[field], field);
  await send("Emulation.setEmulatedMedia", {
    features: [{ name: "forced-colors", value: "active" }],
  });
  await pause(100);
  assert.equal((await readButton()).outline, "solid");
  await send("Emulation.setEmulatedMedia", { features: [] });

  // Space after pointer focus must not restore keyboard decorations; it may
  // activate a native control, so verify on the non-activating diagram canvas.
  await evaluate("location.hash='#diagram'");
  await waitFor(
    "!!document.querySelector('.preview [aria-label=\"Diagram canvas; scroll to pan\"]')",
  );
  const canvas = '.preview [aria-label="Diagram canvas; scroll to pan"]';
  await evaluate(
    `document.querySelector(${JSON.stringify(canvas)}).scrollIntoView({block:"center",behavior:"instant"})`,
  );
  await pause(100);
  await click(canvas);
  await evaluate(
    `document.querySelector(${JSON.stringify(canvas)}).focus({preventScroll:true})`,
  );
  assert.ok(
    await evaluate(
      `document.activeElement===document.querySelector(${JSON.stringify(canvas)})`,
    ),
  );
  const canvasStyle = () =>
    evaluate(
      `(()=>{const v=document.querySelector(${JSON.stringify(canvas)}),z=v.parentElement.querySelector('[aria-live="polite"]');return {marker:getComputedStyle(v,'::after').content,outline:getComputedStyle(v).outlineStyle,zoom:getComputedStyle(z).textDecorationLine}})()`,
    );
  assert.deepEqual(await canvasStyle(), {
    marker: "none",
    outline: "none",
    zoom: "none",
  });
  await press(" ", "Space", 32);
  await press("Shift", "ShiftLeft", 16, 8);
  assert.deepEqual(await canvasStyle(), {
    marker: "none",
    outline: "none",
    zoom: "none",
  });
  await press("ArrowRight", "ArrowRight", 39);
  assert.equal(
    await evaluate("document.documentElement.dataset.ssInput"),
    "keyboard",
  );
  assert.equal((await canvasStyle()).marker, '""');
  assert.equal((await canvasStyle()).zoom, "none");
  console.log(
    checks +
      " pointer/modifier comparisons across " +
      visited.length +
      " component pages in light/dark; keyboard tint, forced colors and canvas focus verified.",
  );
});
