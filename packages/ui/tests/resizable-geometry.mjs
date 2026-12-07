import assert from "node:assert/strict";
import { withBrowser, pause } from "./browser.mjs";

await withBrowser(async ({ send, evaluate, waitFor }) => {
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send("Page.navigate", {
    url: (process.env.DOCS_URL || "http://localhost:3100") + "/#resizable",
  });
  await waitFor("!!document.querySelector('.preview [data-resizable-handle]')");
  const read = (root) =>
    evaluate(`(()=>{
    const group=document.querySelector(${JSON.stringify(root)}),handle=group.querySelector('[data-resizable-handle]'),panels=[...group.querySelectorAll(':scope > [data-resizable-panel]')],h=handle.getBoundingClientRect(),grip=handle.firstElementChild?.getBoundingClientRect(),r=group.getBoundingClientRect();
    return {handle:{x:h.x,y:h.y,width:h.width,height:h.height},grip:grip?{width:grip.width,height:grip.height}:null,panels:panels.map(p=>({width:p.clientWidth,height:p.clientHeight})),width:r.width,height:r.height,value:Number(handle.getAttribute('aria-valuenow')),min:Number(handle.getAttribute('aria-valuemin')),max:Number(handle.getAttribute('aria-valuemax'))};
  })()`);
  async function drag(root, dx, dy) {
    const { handle } = await read(root);
    const x = handle.x + handle.width / 2,
      y = handle.y + handle.height / 2;
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
    await send("Input.dispatchMouseEvent", {
      type: "mousePressed",
      x,
      y,
      button: "left",
      buttons: 1,
      clickCount: 1,
    });
    await send("Input.dispatchMouseEvent", {
      type: "mouseMoved",
      x: x + dx,
      y: y + dy,
      button: "left",
      buttons: 1,
    });
    await pause(100);
    await send("Input.dispatchMouseEvent", {
      type: "mouseReleased",
      x: x + dx,
      y: y + dy,
      button: "left",
      buttons: 0,
      clickCount: 1,
    });
    await pause(100);
  }
  const horizontal = ".preview [data-resizable]",
    vertical = ".customization-preview [data-resizable]";
  await evaluate(
    "document.querySelector('.preview [data-resizable]').scrollIntoView({block:'center',behavior:'instant'})",
  );
  await pause(120);
  const first = await read(horizontal);
  assert.equal(first.handle.width, 8);
  assert.deepEqual(first.grip, { width: 2, height: 32 });
  assert.ok(
    Math.abs(
      (first.panels[0].width /
        (first.panels[0].width + first.panels[1].width)) *
        100 -
        40,
    ) < 1,
  );
  await drag(horizontal, first.width * 0.2, 0);
  const moved = await read(horizontal);
  assert.ok(
    moved.value > first.value + 15 && moved.value <= moved.max,
    JSON.stringify(moved),
  );
  await drag(horizontal, -first.width, 0);
  const clamped = await read(horizontal);
  assert.equal(clamped.value, clamped.min);
  await evaluate(
    "document.querySelector('.customization-preview [data-resizable]').scrollIntoView({block:'center',behavior:'instant'})",
  );
  await pause(120);
  const top = await read(vertical);
  assert.equal(top.handle.height, 8);
  assert.equal(top.grip, null);
  await drag(vertical, 0, 60);
  assert.ok((await read(vertical)).value > top.value + 20);
  // A scoped token changes both the actual handle track and grip, not panel content.
  await evaluate(
    "document.querySelector('.preview [data-resizable]').style.setProperty('--ss-resizebar-size','12px');document.querySelector('.preview [data-resizable]').style.setProperty('--ss-resizebar-grip-length','24px')",
  );
  const themed = await read(horizontal);
  assert.equal(themed.handle.width, 12);
  assert.equal(themed.grip.height, 24);
  await evaluate("document.documentElement.dataset.theme='dark'");
  assert.equal((await read(horizontal)).handle.width, 12);
  // Actual playground replacement, including overlay scrollbar compatibility.
  await evaluate("location.hash='playground'");
  await waitFor(
    "!!document.querySelector('[data-workspace] [data-resizable-handle]')",
  );
  const playground = "[data-workspace] [data-resizable]";
  const initial = await read(playground);
  assert.equal(initial.handle.width, 8);
  await drag(playground, 100, 0);
  assert.ok((await read(playground)).value > initial.value + 3);
  assert.ok(
    await evaluate(
      "document.documentElement.hasAttribute('data-ss-overlay-scrollbars')",
    ),
  );
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await pause(150);
  assert.ok(
    await evaluate(
      "document.querySelector('[data-workspace] [data-resizable-handle]').hidden",
    ),
  );
  assert.ok(
    await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),
  );
  console.log(
    "Resizable pointer dragging, constraints, two orientations, grip sizing, scoped tokens, playground replacement and mobile layout verified.",
  );
});
