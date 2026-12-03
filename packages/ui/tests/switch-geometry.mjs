// Run with the docs server running: node packages/ui/tests/switch-geometry.mjs
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
const chrome =
  process.env.CHROME_PATH ||
  "C:/Program Files/Google/Chrome/Application/chrome.exe";
const profile = await mkdtemp(path.join(tmpdir(), "ss-switch-"));
const port = 19317;
const browser = spawn(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--remote-debugging-port=" + port,
    "--user-data-dir=" + profile,
    "about:blank",
  ],
  { stdio: "ignore" },
);
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let ws;
try {
  let pages;
  for (let i = 0; i < 100; i++) {
    try {
      pages = await (
        await fetch("http://127.0.0.1:" + port + "/json/list")
      ).json();
      break;
    } catch {
      await pause(200);
    }
  }
  assert.ok(pages, "Chrome debugging endpoint unavailable");
  ws = new WebSocket(pages.find((p) => p.type === "page").webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });
  let id = 0;
  const pending = new Map();
  ws.onmessage = (event) => {
    const m = JSON.parse(event.data);
    if (pending.has(m.id)) {
      const { resolve, reject } = pending.get(m.id);
      pending.delete(m.id);
      if (m.error) reject(Error(m.error.message));
      else resolve(m.result);
    }
  };
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const n = ++id;
      pending.set(n, { resolve, reject });
      ws.send(JSON.stringify({ id: n, method, params }));
    });
  const evaluate = async (expression) => {
    const result = await send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (result.exceptionDetails)
      throw Error(JSON.stringify(result.exceptionDetails));
    return result.result.value;
  };
  await send("Page.enable");
  await send("Page.navigate", {
    url: process.env.DOCS_URL || "http://localhost:3100/#switch",
  });
  for (let i = 0; i < 150; i++) {
    if (
      await evaluate(
        'document.querySelectorAll(".preview [role=switch]").length === 4',
      ).catch(() => false)
    )
      break;
    await pause(200);
  }
  assert.equal(
    await evaluate(
      'document.querySelectorAll(".preview [role=switch]").length',
    ),
    4,
    "Expected four switch previews",
  );
  for (const theme of ["light", "dark"]) {
    for (const direction of ["ltr", "rtl"]) {
      for (const zoom of [0.8, 0.9, 1, 1.1, 1.25, 1.5, 2]) {
        await evaluate(
          `document.documentElement.dataset.theme = '${theme}'; document.documentElement.dir='${direction}'; document.querySelector('.preview').style.zoom='${zoom}';`,
        );
        await pause(220);
        const geometry = await evaluate(
          `Array.from(document.querySelectorAll('.preview [role=switch]')).map(b=>{const t=b.getBoundingClientRect(),h=b.querySelector("circle").getBoundingClientRect();return {checked:b.getAttribute('aria-checked')==='true',disabled:b.disabled,width:t.width,height:t.height,thumbWidth:h.width,thumbHeight:h.height,top:h.top-t.top,bottom:t.bottom-h.bottom,left:h.left-t.left,right:t.right-h.right}})`,
        );
        assert.equal(geometry.filter((g) => g.checked).length, 2);
        assert.equal(geometry.filter((g) => g.disabled).length, 2);
        for (const g of geometry) {
          const near = (actual, expected) =>
            assert.ok(
              Math.abs(actual / zoom - expected) < 0.15,
              JSON.stringify({ theme, direction, zoom, g, actual, expected }),
            );
          near(g.width, 44);
          near(g.height, 24);
          near(g.thumbWidth, 20);
          near(g.thumbHeight, 20);
          near(g.top, 2);
          near(g.bottom, 2);
          const right = g.checked === (direction === "ltr");
          near(g.left, right ? 22 : 2);
          near(g.right, right ? 2 : 22);
        }
        console.log("PASS", theme, direction, "zoom", zoom);
      }
    }
  }
  console.log("Switch geometry passed in all 28 combinations.");
} finally {
  ws?.close();
  browser.kill();
  await pause(500);
  await rm(profile, {
    recursive: true,
    force: true,
    maxRetries: 5,
    retryDelay: 300,
  }).catch(() => {});
}
