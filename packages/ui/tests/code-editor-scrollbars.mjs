// Browser regression for source-copy consumers of the virtual editor adapter.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build, preview } from "vite";
import { withBrowser, pause } from "./browser.mjs";

const playground = fileURLToPath(
  new URL("../../../apps/playground/", import.meta.url),
);
const cli = fileURLToPath(
  new URL("../../cli/bin/softsurface-ui.mjs", import.meta.url),
);
const root = await mkdtemp(path.join(playground, ".ss-consumer-"));
let server;
try {
  await mkdir(path.join(root, "src"));
  await symlink(
    fileURLToPath(new URL("../node_modules/", import.meta.url)),
    path.join(root, "node_modules"),
    "junction",
  );
  await writeFile(
    path.join(root, "package.json"),
    JSON.stringify({
      name: "editor-scrollbars-test",
      private: true,
      type: "module",
      dependencies: { react: "19.3.0", "react-dom": "19.3.0", vite: "^7" },
    }),
  );
  await writeFile(
    path.join(root, "index.html"),
    '<!doctype html><html><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>',
  );
  await writeFile(
    path.join(root, "src", "site.css"),
    "body { padding: 24px; }",
  );
  await writeFile(
    path.join(root, "src", "main.tsx"),
    `
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./site.css";
import { CodeEditor } from "./components/ui/components/code-editor/CodeEditor";
import { OverlayScrollbars } from "./components/ui/components/overlay-scrollbars/OverlayScrollbars";
const source = Array.from({length:200}, (_,i) => "Line " + (i+1) + " " + "abcdef ".repeat(100)).join("\\n");
function App() {
  const [manager, setManager] = useState(true);
  const [wrap, setWrap] = useState(false);
  const [numbers, setNumbers] = useState(true);
  return <><button id="manager" onClick={()=>setManager(v=>!v)}>Manager</button>
    <button id="wrap" onClick={()=>setWrap(v=>!v)}>Wrap</button>
    <button id="numbers" onClick={()=>setNumbers(v=>!v)}>Numbers</button>
    <div style={{width:600,maxWidth:"100%"}}><CodeEditor height={280} wordWrap={wrap} lineNumbers={numbers} defaultValue={source} language="text" onEditorMount={editor=>{window.editor=editor}} toolbar={c=><button id="expand" onClick={()=>c.setExpanded(!c.expanded)}>Expand</button>}/></div>
    <div id="native" style={{width:180,height:100,overflow:"auto"}}><div style={{width:400,height:400}}>Native content</div></div>
    {manager && <OverlayScrollbars/>}</>;
}
createRoot(document.getElementById("root")).render(<App/>);
`,
  );
  for (const args of [["init"], ["add", "code-editor", "overlay-scrollbars"]]) {
    execFileSync(process.execPath, [cli, ...args], {
      cwd: root,
      stdio: "pipe",
    });
  }
  const config = {
    root,
    configFile: false,
    esbuild: { jsx: "automatic" },
    logLevel: "error",
  };
  await build(config);
  server = await preview({
    ...config,
    preview: { host: "127.0.0.1", port: 0, strictPort: true },
  });
  await withBrowser(async ({ send, evaluate, waitFor, click, escape }) => {
    await send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await send("Page.navigate", {
      url: "http://127.0.0.1:" + server.httpServer.address().port,
    });
    await waitFor(
      "!!window.editor && !!document.querySelector('[data-code-editor][data-ready=true]')",
    );
    const surface = "[data-editor-surface]";
    const state = () =>
      evaluate(
        `(()=>{const e=window.editor,l=e.getLayoutInfo(),r=document.querySelector('${surface}').getBoundingClientRect();return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,contentLeft:l.contentLeft,width:l.contentWidth,height:l.height,scrollWidth:e.getScrollWidth(),scrollHeight:e.getScrollHeight(),x:e.getScrollLeft(),y:e.getScrollTop(),vertical:l.verticalScrollbarWidth,horizontal:l.horizontalScrollbarHeight}})()`,
      );
    const thumb = (axis) =>
      evaluate(
        `(()=>{const t=document.querySelector('[data-ss-scrollbar-thumb="${axis}"]');if(!t)return null;const r=t.getBoundingClientRect();return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height,color:getComputedStyle(t).backgroundColor,hit:document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)===t}})()`,
      );
    const hover = async (selector) => {
      const p = await evaluate(
        `(()=>{const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`,
      );
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", ...p });
      await pause(120);
    };
    const drag = async (axis, dx, dy) => {
      const b = await thumb(axis);
      assert.ok(b?.hit, JSON.stringify({ axis, b }));
      const x = (b.left + b.right) / 2,
        y = (b.top + b.bottom) / 2;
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
      await send("Input.dispatchMouseEvent", {
        type: "mouseReleased",
        x: x + dx,
        y: y + dy,
        button: "left",
        buttons: 0,
        clickCount: 1,
      });
      await pause(180);
    };
    await waitFor(
      "window.editor.getLayoutInfo().verticalScrollbarWidth===0 && window.editor.getLayoutInfo().horizontalScrollbarHeight===0",
    );
    await evaluate(
      "window.editor.setScrollPosition({scrollTop:0,scrollLeft:0})",
    );
    await hover(surface);
    await waitFor(
      "document.querySelectorAll('[data-ss-scrollbar-thumb]').length===2",
    );
    let a = await state(),
      v = await thumb("vertical"),
      h = await thumb("horizontal");
    assert.ok(
      Math.abs(v.right - a.right) < 1 &&
        Math.abs(v.top - a.top) < 1 &&
        Math.abs(h.bottom - a.bottom) < 1 &&
        Math.abs(h.left - a.left - a.contentLeft) < 1,
      JSON.stringify({ a, v, h }),
    );
    assert.equal(v.width, 4);
    assert.equal(h.height, 4);
    await drag("vertical", 0, a.bottom - v.bottom);
    a = await state();
    v = await thumb("vertical");
    assert.ok(
      Math.abs(a.y - (a.scrollHeight - a.height)) <= 1 &&
        Math.abs(v.bottom - a.bottom) < 1,
      JSON.stringify({ a, v }),
    );
    await hover(surface);
    await drag("horizontal", a.right - 4 - h.right, 0);
    a = await state();
    h = await thumb("horizontal");
    assert.ok(
      Math.abs(a.x - (a.scrollWidth - a.width)) <= 1 &&
        Math.abs(h.right - (a.right - 4)) < 1,
      JSON.stringify({ a, h }),
    );
    await evaluate(
      "window.editor.setScrollPosition({scrollTop:0,scrollLeft:0})",
    );
    await hover(surface);
    await pause(100);
    v = await thumb("vertical");
    await send("Input.dispatchMouseEvent", {
      type: "mouseWheel",
      x: v.left + 2,
      y: v.top + 2,
      deltaX: 0,
      deltaY: 120,
    });
    await pause(120);
    assert.ok((await state()).y > 0);
    await evaluate(
      "window.editor.setPosition({lineNumber:200,column:1});window.editor.revealPositionInCenter({lineNumber:200,column:1})",
    );
    await pause(120);
    a = await state();
    v = await thumb("vertical");
    assert.ok(a.y > 1000 && v.top > a.top);
    await click("#numbers");
    await evaluate(
      "window.editor.setScrollPosition({scrollLeft:0,scrollTop:0})",
    );
    await hover(surface);
    a = await state();
    h = await thumb("horizontal");
    assert.ok(Math.abs(h.left - a.left - a.contentLeft) < 1);
    await click("#wrap");
    await hover(surface);
    await waitFor(
      "!document.querySelector('[data-ss-scrollbar-thumb=horizontal]')",
    );
    await click("#wrap");
    await hover(surface);
    await waitFor(
      "!!document.querySelector('[data-ss-scrollbar-thumb=horizontal]')",
    );
    await click("#expand");
    await waitFor(
      "document.querySelector('[data-code-editor]').dataset.expanded==='true'",
    );
    await hover(surface);
    await waitFor(
      "!!document.querySelector('[data-code-editor] [data-ss-scrollbar-thumb=vertical]')",
    );
    await escape();
    await hover("#native");
    await waitFor(
      "document.querySelectorAll('[data-ss-scrollbar-thumb]').length===2",
    );
    assert.ok((await thumb("vertical")).hit);
    await click("#manager");
    await waitFor(
      "window.editor.getLayoutInfo().verticalScrollbarWidth===6 && window.editor.getLayoutInfo().horizontalScrollbarHeight===6",
    );
    assert.equal(
      await evaluate(
        "document.querySelectorAll('[data-ss-scrollbar-thumb]').length",
      ),
      0,
    );
    await click("#manager");
    await waitFor("window.editor.getLayoutInfo().verticalScrollbarWidth===0");
    await send("Emulation.setEmulatedMedia", {
      features: [{ name: "forced-colors", value: "active" }],
    });
    await waitFor("window.editor.getLayoutInfo().verticalScrollbarWidth===6");
    assert.equal(
      await evaluate(
        "document.querySelectorAll('[data-ss-scrollbar-thumb]').length",
      ),
      0,
    );
    await send("Emulation.setEmulatedMedia", {
      features: [{ name: "forced-colors", value: "none" }],
    });
    await waitFor("window.editor.getLayoutInfo().verticalScrollbarWidth===0");
    console.log(
      "PASS shared editor overlay thumbs, exact endpoints, gutter, wheel, keyboard reveal, word wrap, fullscreen, native scrollbars, manager and forced-colors fallbacks",
    );
  });
} finally {
  await server?.close();
  await rm(root, { recursive: true, force: true });
}
