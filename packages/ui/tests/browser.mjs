import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

export const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Drive two independent touch IDs through the real browser pointer pipeline. */
export async function checkPinchZoom({ send, evaluate, waitFor }, selector) {
  const measure = () =>
    evaluate(`(()=>{
    const svg=document.querySelector(${JSON.stringify(selector)});
    const v=svg.closest('[aria-label="Diagram canvas; scroll to pan"]');
    const r=v.getBoundingClientRect(),b=svg.getBoundingClientRect();
    return {left:b.left,top:b.top,width:b.width,height:b.height,scale:b.width/svg.viewBox.baseVal.width,
      x:(Math.max(0,r.left)+Math.min(innerWidth,r.right))/2,
      y:(Math.max(0,r.top)+Math.min(innerHeight,r.bottom))/2,
      span:Math.min(32,(Math.min(innerWidth,r.right)-Math.max(0,r.left))/8),
      pageScale:visualViewport.scale};
  })()`);
  const start = await measure();
  assert.ok(start.span > 10, "Touch canvas must have a visible target");
  const points = (x, y, distance) => [
    { id: 11, x: x - distance, y },
    { id: 12, x: x + distance, y },
  ];
  const dispatch = (type, touchPoints) =>
    send("Input.dispatchTouchEvent", { type, touchPoints });
  await dispatch("touchStart", points(start.x, start.y, start.span));
  const movedX = start.x + 12,
    movedY = start.y + 8;
  await dispatch("touchMove", points(movedX, movedY, start.span * 1.6));
  await pause(150);
  const spread = await measure();
  assert.ok(
    Math.abs(spread.scale / start.scale - 1.6) < 0.03,
    JSON.stringify({ start, spread }),
  );
  assert.ok(
    Math.abs(
      (start.x - start.left) / start.width -
        (movedX - spread.left) / spread.width,
    ) < 0.012,
    JSON.stringify({ start, spread }),
  );
  assert.ok(
    Math.abs(
      (start.y - start.top) / start.height -
        (movedY - spread.top) / spread.height,
    ) < 0.012,
    JSON.stringify({ start, spread }),
  );
  await dispatch("touchMove", points(movedX, movedY, start.span));
  await pause(150);
  const pinched = await measure();
  assert.ok(
    Math.abs(pinched.scale - start.scale) < 0.01,
    JSON.stringify({ start, pinched }),
  );
  await dispatch("touchEnd", [{ id: 12, x: movedX + start.span, y: movedY }]);
  await pause(100);
  const lifted = await measure();
  assert.ok(
    Math.abs(lifted.left - pinched.left) < 2 &&
      Math.abs(lifted.top - pinched.top) < 2,
    JSON.stringify({ pinched, lifted }),
  );
  await dispatch("touchMove", [
    { id: 11, x: movedX - start.span + 18, y: movedY + 14 },
  ]);
  await pause(150);
  const continued = await measure();
  assert.ok(
    Math.abs(continued.scale - pinched.scale) < 0.01 &&
      Math.abs(continued.left - lifted.left - 18) < 2 &&
      Math.abs(continued.top - lifted.top - 14) < 2,
    JSON.stringify({ lifted, continued }),
  );
  await dispatch("touchEnd", []);
  await waitFor(
    `!document.querySelector(${JSON.stringify(selector)}).closest('[aria-label="Diagram canvas; scroll to pan"]').hasAttribute('data-dragging')`,
  );
  assert.equal(
    continued.pageScale,
    start.pageScale,
    "Browser page must not zoom",
  );
}

/** Exercise the actual editor input, not a synthetic native textarea value. */
export async function editorShortcut(send, key, modifiers = 2) {
  const code = key.length === 1 ? "Key" + key.toUpperCase() : key;
  const virtual =
    key.length === 1
      ? key.toUpperCase().charCodeAt(0)
      : {
          Escape: 27,
          Enter: 13,
          End: 35,
          Home: 36,
          ArrowDown: 40,
          ArrowUp: 38,
        }[key];
  for (const type of ["keyDown", "keyUp"]) {
    await send("Input.dispatchKeyEvent", {
      type,
      key,
      code,
      modifiers,
      windowsVirtualKeyCode: virtual,
    });
  }
}
export async function setCodeEditorValue(
  { send, evaluate, waitFor },
  label,
  value,
) {
  const selector =
    "[data-code-editor][aria-label=" +
    JSON.stringify(label) +
    "][data-ready=true] [role=textbox]";
  await waitFor("!!document.querySelector(" + JSON.stringify(selector) + ")");
  await evaluate(
    "document.querySelector(" + JSON.stringify(selector) + ").focus()",
  );
  await editorShortcut(send, "a");
  if (value) await send("Input.insertText", { text: value });
  else {
    for (const type of ["keyDown", "keyUp"])
      await send("Input.dispatchKeyEvent", {
        type,
        key: "Backspace",
        code: "Backspace",
        windowsVirtualKeyCode: 8,
      });
  }
}

export async function withBrowser(run) {
  const chrome =
    process.env.CHROME_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe";
  const profile = await mkdtemp(path.join(tmpdir(), "ss-browser-"));
  const browser = spawn(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--remote-debugging-port=0",
      "--user-data-dir=" + profile,
      "--window-size=1280,900",
      "about:blank",
    ],
    { stdio: "ignore" },
  );
  let ws;
  try {
    const { readFile } = await import("node:fs/promises");
    let port;
    for (let i = 0; i < 100; i++) {
      try {
        port = (
          await readFile(path.join(profile, "DevToolsActivePort"), "utf8")
        ).split(/\r?\n/)[0];
        if (port) break;
      } catch {}
      await pause(100);
    }
    assert.ok(port, "Chrome debugging endpoint unavailable");
    const pages = await (
      await fetch("http://127.0.0.1:" + port + "/json/list")
    ).json();
    ws = new WebSocket(
      pages.find((p) => p.type === "page").webSocketDebuggerUrl,
    );
    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });
    let id = 0;
    const pending = new Map();
    const errors = [];
    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      if (message.method === "Runtime.exceptionThrown")
        errors.push(
          message.params.exceptionDetails.exception?.description ??
            message.params.exceptionDetails.text,
        );
      const request = pending.get(message.id);
      if (!request) return;
      pending.delete(message.id);
      if (message.error) request.reject(Error(message.error.message));
      else request.resolve(message.result);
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
    const waitFor = async (expression, description = expression) => {
      for (let i = 0; i < 100; i++) {
        if (await evaluate(expression).catch(() => false)) return;
        await pause(100);
      }
      throw Error("Timed out: " + description + "\n" + errors.join("\n"));
    };
    const click = async (selector) => {
      const rect = await evaluate(
        "(()=>{const el=document.querySelector(" +
          JSON.stringify(selector) +
          "); if(!el) return null;el.scrollIntoView({block:'nearest',inline:'nearest'});const r=el.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()",
      );
      assert.ok(rect, "Missing click target: " + selector);
      for (const type of ["mousePressed", "mouseReleased"])
        await send("Input.dispatchMouseEvent", {
          type,
          ...rect,
          button: "left",
          clickCount: 1,
        });
    };
    const escape = async () => {
      for (const type of ["keyDown", "keyUp"])
        await send("Input.dispatchKeyEvent", {
          type,
          key: "Escape",
          code: "Escape",
          windowsVirtualKeyCode: 27,
        });
    };
    await send("Runtime.enable");
    await send("Page.enable");
    await run({ send, evaluate, waitFor, click, escape, errors });
    assert.deepEqual(errors, [], "Uncaught browser errors");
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
}
