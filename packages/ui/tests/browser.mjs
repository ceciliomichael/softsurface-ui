import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

export const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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
