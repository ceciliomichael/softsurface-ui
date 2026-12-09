// Real Chromium interaction regression for the application-wide overlay manager.
import assert from "node:assert/strict";
import { withBrowser, pause } from "./browser.mjs";

const url = process.env.DOCS_URL || "http://localhost:3100";
await withBrowser(async ({ send, evaluate, waitFor }) => {
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send("Page.navigate", { url: url + "/#diagram-playground" });
  await waitFor(
    "document.documentElement.hasAttribute('data-ss-overlay-scrollbars')",
  );
  await waitFor(
    "!!document.querySelector('[data-code-editor][aria-label=\"Diagram source\"][data-ready=true]')",
  );

  const count = () =>
    evaluate("document.querySelectorAll('[data-ss-scrollbar-thumb]').length");
  const hover = async (selector) => {
    const point = await evaluate(`(()=>{
      const rect=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();
      return {x:rect.left+rect.width/2,y:rect.top+Math.min(25,rect.height/2)};
    })()`);
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", ...point });
    await pause(100);
  };
  const measure = (selector) =>
    evaluate(`(()=>{
    const element=document.querySelector(${JSON.stringify(selector)}),r=element.getBoundingClientRect(),s=getComputedStyle(element);
    return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,
      clientWidth:element.clientWidth,clientHeight:element.clientHeight,
      scrollWidth:element.scrollWidth,scrollHeight:element.scrollHeight,
      scrollTop:element.scrollTop,scrollLeft:element.scrollLeft,
      gapX:element.offsetWidth-element.clientWidth-parseFloat(s.borderLeftWidth)-parseFloat(s.borderRightWidth),
      gapY:element.offsetHeight-element.clientHeight-parseFloat(s.borderTopWidth)-parseFloat(s.borderBottomWidth)};
  })()`);
  const thumb = (axis) =>
    evaluate(`(()=>{
    const element=document.querySelector('[data-ss-scrollbar-thumb="${axis}"]');
    if(!element)return null;
    const r=element.getBoundingClientRect(),host=element.parentElement.parentElement;
    return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height,
      host:host.id||host.tagName,hit:document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)===element};
  })()`);
  async function drag(axis, dx, dy) {
    const bar = await thumb(axis);
    assert.ok(bar?.hit, JSON.stringify({ axis, bar }));
    const point = {
      x: (bar.left + bar.right) / 2,
      y: (bar.top + bar.bottom) / 2,
    };
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", ...point });
    await send("Input.dispatchMouseEvent", {
      type: "mousePressed",
      ...point,
      button: "left",
      buttons: 1,
      clickCount: 1,
    });
    await send("Input.dispatchMouseEvent", {
      type: "mouseMoved",
      x: point.x + dx,
      y: point.y + dy,
      button: "left",
      buttons: 1,
    });
    await pause(100);
    await send("Input.dispatchMouseEvent", {
      type: "mouseReleased",
      x: point.x + dx,
      y: point.y + dy,
      button: "left",
      buttons: 0,
      clickCount: 1,
    });
    await pause(100);
  }

  // Test arbitrary scroll containers, not just elements that use library classes.
  await evaluate(`(()=>{
    document.documentElement.style.overflow="hidden";
    document.body.insertAdjacentHTML("beforeend",'<div id="ss-test-outer" style="position:fixed;z-index:10;left:200px;top:130px;width:320px;height:190px;overflow:auto;background:var(--ss-panel);border:1px solid;--ss-scrollbar-size:6px"><div id="ss-test-inner" style="height:90px;overflow-x:auto;overflow-y:hidden"><div style="width:1400px;height:80px">Wide content</div></div><div id="ss-test-filler" style="height:800px">Tall content</div></div><div id="ss-test-blank" style="position:fixed;z-index:10;left:560px;top:130px;width:160px;height:90px;background:var(--ss-panel)">Not scrollable</div>');
  })()`);
  await hover("#ss-test-blank");
  assert.equal(await count(), 0);
  const before = await measure("#ss-test-outer");
  const innerBefore = await measure("#ss-test-inner");
  assert.equal(before.gapX, 0);
  assert.equal(innerBefore.gapY, 0);
  await hover("#ss-test-inner");
  await waitFor(
    "document.querySelectorAll('[data-ss-scrollbar-thumb]').length===2",
  );
  assert.deepEqual(
    await measure("#ss-test-outer"),
    before,
    "hover changes container dimensions",
  );
  assert.deepEqual(
    await measure("#ss-test-inner"),
    innerBefore,
    "hover changes content dimensions",
  );
  const v = await thumb("vertical"),
    h = await thumb("horizontal");
  assert.ok(
    Math.abs(v.right - (before.right - 1)) < 1 &&
      Math.abs(v.top - (before.top + 1)) < 1 &&
      v.width === 6,
    JSON.stringify(v),
  );
  assert.ok(
    Math.abs(h.bottom - innerBefore.bottom) < 1 &&
      Math.abs(h.left - innerBefore.left) < 1 &&
      h.height === 6,
    JSON.stringify(h),
  );
  await drag("horizontal", 200, 0);
  assert.ok(
    (await measure("#ss-test-inner")).scrollLeft > 500,
    "horizontal thumb drag",
  );
  await evaluate("document.querySelector('#ss-test-inner').scrollLeft=1e6");
  await hover("#ss-test-inner");
  assert.ok(
    Math.abs((await thumb("horizontal")).right - innerBefore.right) < 1,
    "horizontal thumb reaches the usable right edge",
  );
  await hover("#ss-test-inner");
  await drag("vertical", 0, 120);
  assert.ok(
    (await measure("#ss-test-outer")).scrollTop > 400,
    "vertical thumb drag",
  );
  await evaluate("document.querySelector('#ss-test-outer').scrollTop=1e6");
  await hover("#ss-test-outer");
  assert.ok(
    Math.abs((await thumb("vertical")).bottom - (before.bottom - 1)) < 1,
    "vertical thumb reaches the usable bottom edge",
  );
  await hover("#ss-test-blank");
  assert.equal(await count(), 0, "hover exit hides thumbs");

  // Scroll, focus, and resize remain native while bars overlay the content.
  await evaluate("document.querySelector('#ss-test-outer').scrollTop=0");
  await hover("#ss-test-inner");
  const old = await thumb("vertical");
  await send("Input.dispatchMouseEvent", {
    type: "mouseWheel",
    x: 300,
    y: 170,
    deltaX: 0,
    deltaY: 150,
  });
  await pause(200);
  assert.ok(
    (await measure("#ss-test-outer")).scrollTop > 0,
    "native wheel scrolling",
  );
  assert.ok(
    (await thumb("vertical")).top > old.top,
    "thumb follows native scrolling",
  );
  await evaluate(
    "document.querySelector('#ss-test-outer').scrollTop=0;document.querySelector('#ss-test-filler').style.height='0px'",
  );
  await hover("#ss-test-inner");
  await waitFor(
    "!document.querySelector('[data-ss-scrollbar-thumb=vertical]')",
  );
  assert.ok(await thumb("horizontal"), "remaining horizontal scrollbar");
  await evaluate("document.querySelector('#ss-test-outer').remove()");
  await pause(100);
  assert.equal(await count(), 0, "removed target leaves no stale scrollbar");

  // Actual top-layer dialog and popover must receive their own interactive
  // thumb layers rather than drawing behind the modal backdrop.
  await evaluate(`(()=>{
    const dialog=document.createElement("dialog");
    dialog.id="ss-test-dialog";dialog.style.cssText="width:340px;height:240px;padding:12px;overflow:hidden;border:0;border-radius:12px;background:var(--ss-panel)";
    dialog.innerHTML='<div id="ss-modal-scroll" style="height:130px;overflow:auto"><div style="height:800px">Dialog content</div></div><div id="ss-test-popover" popover="manual" style="position:fixed;inset:auto;top:150px;left:800px;width:220px;height:120px;overflow:auto;padding:0;border:0;background:var(--ss-panel)"><div style="height:600px">Popover content</div></div>';
    document.body.append(dialog);dialog.showModal();
  })()`);
  await hover("#ss-modal-scroll");
  await waitFor(
    "!!document.querySelector('#ss-test-dialog [data-ss-scrollbar-thumb=vertical]')",
  );
  assert.equal((await thumb("vertical")).host, "ss-test-dialog");
  await drag("vertical", 0, 70);
  assert.ok(
    (await measure("#ss-modal-scroll")).scrollTop > 150,
    "modal thumb drag",
  );
  await evaluate("document.querySelector('#ss-test-popover').showPopover()");
  await hover("#ss-test-popover");
  await waitFor(
    "!!document.querySelector('#ss-test-popover [data-ss-scrollbar-thumb=vertical]')",
  );
  assert.equal((await thumb("vertical")).host, "ss-test-popover");
  await drag("vertical", 0, 80);
  assert.ok(
    (await measure("#ss-test-popover")).scrollTop > 150,
    "popover thumb drag",
  );
  await evaluate(
    "document.querySelector('#ss-test-popover').hidePopover();document.querySelector('#ss-test-dialog').close();document.querySelector('#ss-test-dialog').remove()",
  );
  await hover("#ss-test-blank");
  assert.equal(await count(), 0);

  // Page scrolling is supported as well as nested containers.
  await evaluate(`(()=>{
    document.documentElement.style.overflow="auto";
    const space=document.createElement("div");space.id="ss-test-page";space.style.height="2000px";document.body.append(space);
  })()`);
  await hover("#ss-test-blank");
  await waitFor(
    "!!document.querySelector('[data-ss-scrollbar-thumb=vertical]')",
  );
  const pageBar = await thumb("vertical");
  assert.equal(pageBar.host, "BODY");
  assert.ok(Math.abs(pageBar.right - 1440) < 1, JSON.stringify(pageBar));
  await drag("vertical", 0, 300);
  assert.ok(await evaluate("window.scrollY>100"), "document scrollbar drag");

  // Accessibility modes restore the native browser scrollbars.
  await send("Emulation.setEmulatedMedia", {
    features: [{ name: "forced-colors", value: "active" }],
  });
  await waitFor(
    "!document.documentElement.hasAttribute('data-ss-overlay-scrollbars')",
  );
  assert.equal(await count(), 0);
  assert.equal(
    await evaluate("getComputedStyle(document.documentElement).scrollbarWidth"),
    "auto",
  );
  await send("Emulation.setEmulatedMedia", {
    features: [{ name: "forced-colors", value: "none" }],
  });
  await waitFor(
    "document.documentElement.hasAttribute('data-ss-overlay-scrollbars')",
  );
  await send("Emulation.setTouchEmulationEnabled", {
    enabled: true,
    maxTouchPoints: 1,
  });
  await waitFor(
    "!document.documentElement.hasAttribute('data-ss-overlay-scrollbars')",
  );
  assert.equal(await count(), 0, "touch uses native scrolling");
  console.log(
    "Hover-only overlays, zero reserved space, nested targets, both drag axes, wheel tracking, dynamic removal, dialogs, popovers, document scrolling and accessibility fallbacks verified.",
  );
});
