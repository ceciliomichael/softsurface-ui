import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtemp, mkdir, writeFile, readFile, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build, createServer } from "vite";
import { withBrowser, pause } from "./browser.mjs";

const playground = fileURLToPath(
  new URL("../../../apps/playground/", import.meta.url),
);
const cli = fileURLToPath(
  new URL("../../cli/bin/softsurface-ui.mjs", import.meta.url),
);
const generator = fileURLToPath(
  new URL("../../cli/scripts/build-registry.mjs", import.meta.url),
);
const root = await mkdtemp(path.join(playground, ".ss-consumer-"));
let server;
try {
  await mkdir(path.join(root, "src"));
  await writeFile(
    path.join(root, "package.json"),
    JSON.stringify({
      name: "overlay-test",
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
    ":root { --ss-motion: 0ms; } body { padding: 24px; }",
  );
  const registry = JSON.parse(
    execFileSync(process.execPath, [generator], { encoding: "utf8" }) &&
      (await readFile(
        path.join(path.dirname(cli), "../registry.json"),
        "utf8",
      )),
  );
  const imports = new Map();
  for (const { entry, exports } of Object.values(registry.components))
    imports.set(entry, exports);
  const source =
    'import React, {useState} from "react";\nimport {createRoot} from "react-dom/client";\nimport "./site.css";\n' +
    [...imports]
      .map(
        ([entry, names]) =>
          "import {" +
          names.join(",") +
          '} from "./components/ui/' +
          entry.replace(/\.tsx$/, "") +
          '";',
      )
      .join("\n") +
    `
const options = Array.from({length: 10}, (_,i)=>({value:String(i),label:"Option "+i}));
function App() {
  const [modal,setModal]=useState(false);
  const [drawer,setDrawer]=useState(false);
  const [confirm,setConfirm]=useState(false);
  const [toast,setToast]=useState(false);
  const [selected,setSelected]=useState("");
  const items=[{id:"edit",label:"Edit item",onSelect:()=>setSelected("edited")}, ...options.map(o=>({id:o.value,label:o.label,onSelect:()=>setSelected(o.value)}))];
  return <>
    <Button id="open-dialog" onClick={()=>setModal(true)}>Open dialog</Button>
    <Button id="open-drawer" onClick={()=>setDrawer(true)}>Open drawer</Button>
    <div id="wide-table" style={{width:220}}><Table columns={["Wide column","Another column"]}><tr><td style={{minWidth:400}}>Wide content</td><td>End</td></tr></Table></div>
    <Popover label="Long popover"><div style={{height:650}}>Long content</div></Popover>
    <Card id="scroll-card" style={{height:100,width:200,overflow:"auto"}}><div style={{height:300}}>Card content</div></Card>
    <Textarea aria-label="Long text" rows={3} defaultValue={Array.from({length:20},(_,i)=>"Line "+i).join("\\n")}/>
    <div id="table-clip" style={{width:240,height:95,overflow:"auto",transform:"translateZ(0)",marginTop:30}}>
      <Table columns={["Actions"]}><tr><td><DropdownMenu label="Table menu" items={items}/></td></tr></Table>
      <div style={{height:250}}/>
    </div>
    <div id="edge" style={{position:"fixed",right:12,bottom:12,width:180}}>
      <Dropdown label="Edge dropdown" options={options}/>
    </div>
    <div id="page-tip" style={{overflow:"hidden",height:36,marginTop:30,width:110}}><Tooltip content="Page tooltip"><Button>Help</Button></Tooltip></div>
    <Dialog title="Parent dialog" open={modal} onOpenChange={setModal}>
      <div id="modal-clip" style={{height:95,overflow:"auto",transform:"translateZ(0)"}}>
        <Dropdown label="Dialog dropdown" options={options} onValueChange={setSelected}/>
        <div style={{height:280}}/>
      </div>
      <Popover label="Dialog popover"><Dropdown label="Nested dropdown" options={options}/></Popover>
      <Tooltip content="Modal tooltip"><Button>Modal help</Button></Tooltip>
      <Button id="show-toast" onClick={()=>setToast(true)}>Notify</Button>
      <Button id="open-confirm" onClick={()=>setConfirm(true)}>Confirm</Button>
      <AlertDialog title="Confirm dialog" description="Continue?" open={confirm} onOpenChange={setConfirm} onConfirm={()=>setConfirm(false)} style={{maxHeight:180}}><div style={{height:300}}>Long confirmation</div></AlertDialog>
    </Dialog>
    <Drawer title="Side drawer" open={drawer} onOpenChange={setDrawer}><DropdownMenu label="Drawer menu" items={items}/><div style={{height:1200}}/><Button id="close-drawer" onClick={()=>setDrawer(false)}>Close drawer</Button></Drawer>
    <Toast title="Notification" open={toast} onOpenChange={setToast}/>
    <output id="selected">{selected}</output>
    <div id="all-exports" data-count={${[...new Set([...imports.values()].flat())].join(",") ? "[" + [...new Set([...imports.values()].flat())].join(",") + "].length" : "0"}}/>
  </>;
}
createRoot(document.getElementById("root")).render(<App/>);
`;
  await writeFile(path.join(root, "src", "main.tsx"), source);
  for (const args of [["init"], ["add", "--all"]])
    execFileSync(process.execPath, [cli, ...args], {
      cwd: root,
      stdio: "pipe",
    });
  assert.match(
    await readFile(path.join(root, "src", "site.css"), "utf8"),
    /@import.*globals\.css/,
  );
  const config = {
    root,
    configFile: false,
    esbuild: { jsx: "automatic" },
    logLevel: "error",
  };
  await build(config);
  server = await createServer({
    ...config,
    server: { host: "127.0.0.1", port: 0, strictPort: true },
  });
  await server.listen();
  const address = server.httpServer.address();
  await withBrowser(async ({ send, evaluate, waitFor, click, escape }) => {
    await send("Page.navigate", { url: "http://127.0.0.1:" + address.port });
    await waitFor(
      "document.querySelector('#open-dialog') !== null",
      "consumer app",
    );
    assert.equal(
      await evaluate(
        "Number(document.querySelector('#all-exports').dataset.count)",
      ),
      37,
    );
    const visible = (selector) =>
      "!!document.querySelector(" + JSON.stringify(selector) + ")";
    const layer = (selector) => selector + ":popover-open";
    async function checkInset(selector, axis = "vertical") {
      const data = await evaluate(
        "(" +
          function inspectInset(selector, axis) {
            const outer = document.querySelector(selector);
            const inner = outer.firstElementChild;
            const a = outer.getBoundingClientRect(),
              b = inner.getBoundingClientRect();
            return {
              inset: [b.left - a.left, a.right - b.right, a.bottom - b.bottom],
              overflow:
                axis === "horizontal"
                  ? inner.scrollWidth > inner.clientWidth
                  : inner.scrollHeight > inner.clientHeight,
              outer: getComputedStyle(outer).overflowY,
              inner: getComputedStyle(inner).overflowY,
            };
          }.toString() +
          ")(" +
          JSON.stringify(selector) +
          "," +
          JSON.stringify(axis) +
          ")",
      );
      assert.ok(
        data.inset.every((n) => Math.abs(n) < 0.8) &&
          data.overflow &&
          data.outer === "hidden" &&
          data.inner === "auto",
        JSON.stringify({ selector, data }),
      );
    }
    await checkInset("#wide-table > div", "horizontal");
    for (const theme of ["light", "dark"]) {
      await evaluate(
        "document.documentElement.dataset.theme=" + JSON.stringify(theme),
      );
      for (const selector of ["#scroll-card", "textarea"]) {
        const data = await evaluate(
          "(" +
            function inspectTrack(selector) {
              const el = document.querySelector(selector);
              return {
                overflow: el.scrollHeight > el.clientHeight,
                margin: getComputedStyle(el, "::-webkit-scrollbar-track")
                  .marginTop,
              };
            }.toString() +
            ")(" +
            JSON.stringify(selector) +
            ")",
        );
        assert.ok(data.overflow, JSON.stringify(data));
      }
    }
    await click('button[aria-label="Long popover"]');
    await waitFor(
      "!!document.querySelector('[data-ss-floating]:popover-open')",
    );
    await checkInset("[data-ss-floating]:popover-open");
    await escape();
    async function check(selector, outside) {
      await waitFor(visible(layer(selector)), selector + " top layer");
      await pause(80);
      const data = await evaluate(
        "(" +
          function inspect(selector, outside) {
            const panel = document.querySelector(selector),
              r = panel.getBoundingClientRect();
            const first =
              panel.querySelector("[role=option],[role=menuitem],button") ||
              panel;
            const f = first.getBoundingClientRect();
            const hit = document.elementFromPoint(
              f.x + f.width / 2,
              f.y + f.height / 2,
            );
            return {
              rect: [r.left, r.top, r.right, r.bottom],
              viewport: [innerWidth, innerHeight],
              hit: panel.contains(hit),
              outside: outside
                ? r.bottom >
                  document.querySelector(outside).getBoundingClientRect()
                    .bottom +
                    2
                : true,
              placement: panel.dataset.ssPlacement,
              scroll: (() => {
                const scroller = panel.firstElementChild;
                if (!panel.matches("[role=menu],[role=listbox]")) return null;
                const s = scroller.getBoundingClientRect();
                return {
                  inset: [
                    s.left - r.left,
                    s.top - r.top,
                    r.right - s.right,
                    r.bottom - s.bottom,
                  ],
                  overflow: scroller.scrollHeight > scroller.clientHeight,
                  outerOverflow: getComputedStyle(panel).overflowY,
                  innerOverflow: getComputedStyle(scroller).overflowY,
                };
              })(),
            };
          }.toString() +
          ")(" +
          JSON.stringify(selector) +
          "," +
          JSON.stringify(outside ?? null) +
          ")",
      );
      assert.ok(
        data.rect[0] >= 7 &&
          data.rect[1] >= 7 &&
          data.rect[2] <= data.viewport[0] - 7 &&
          data.rect[3] <= data.viewport[1] - 7,
        JSON.stringify(data),
      );
      assert.ok(data.hit && data.outside, JSON.stringify(data));
      if (data.scroll) {
        assert.ok(
          data.scroll.inset.every((n) => Math.abs(n) < 0.8),
          JSON.stringify(data),
        );
        assert.ok(data.scroll.overflow, JSON.stringify(data));
        assert.equal(data.scroll.outerOverflow, "hidden");
        assert.equal(data.scroll.innerOverflow, "auto");
      }
      return data;
    }
    await click('button[aria-label="Table menu"]');
    await check("[role=menu]", "#table-clip");
    await click("[role=menuitem]");
    await waitFor("document.querySelector('#selected').textContent==='edited'");
    await click('button[aria-label="Edge dropdown"]');
    const edge = await check("[role=listbox]");
    assert.equal(edge.placement, "top");
    await send("Input.dispatchKeyEvent", {
      type: "keyDown",
      key: "End",
      code: "End",
      windowsVirtualKeyCode: 35,
    });
    await waitFor(
      "document.querySelector('[role=listbox]').firstElementChild.scrollTop>0",
      "keyboard scrolling",
    );
    await escape();
    await waitFor("!document.querySelector('[role=listbox]')");
    await click("#open-dialog");
    await waitFor("!!document.querySelector('dialog[open]')");
    await click('button[aria-label="Dialog dropdown"]');
    await check("[role=listbox]", "#modal-clip");
    await click("[role=option]:nth-child(2)");
    await waitFor("document.querySelector('#selected').textContent==='1'");
    await click('button[aria-label="Dialog dropdown"]');
    await check("[role=listbox]");
    await escape();
    await waitFor(
      "!document.querySelector('[role=listbox]') && !!document.querySelector('dialog[open]')",
    );
    assert.equal(
      await evaluate("document.activeElement.getAttribute('aria-label')"),
      "Dialog dropdown",
    );
    await click('button[aria-label="Dialog popover"]');
    await waitFor(
      "!!document.querySelector('[data-ss-floating]:popover-open')",
    );
    await click('button[aria-label="Nested dropdown"]');
    await check("[role=listbox]");
    await escape();
    await waitFor(
      "!document.querySelector('[role=listbox]') && document.querySelectorAll('[data-ss-floating]:popover-open').length===1",
    );
    await escape();
    await waitFor(
      "!document.querySelector('[data-ss-floating]:popover-open') && !!document.querySelector('dialog[open]')",
    );
    await evaluate(
      "Array.from(document.querySelectorAll('button')).find(b=>b.textContent==='Modal help').focus()",
    );
    await waitFor(visible("[role=tooltip]:popover-open"), "modal tooltip");
    await escape();
    await waitFor("!document.querySelector('[role=tooltip]:popover-open')");
    await click("#show-toast");
    await waitFor(
      "!!document.querySelector('dialog[open] [data-ss-toast-layer]:popover-open')",
      "toast in modal",
    );
    await click('button[aria-label="Dismiss notification"]');
    await waitFor(
      "!document.querySelector('[data-ss-toast-layer]:popover-open')",
    );
    await click("#open-confirm");
    await waitFor("document.querySelectorAll('dialog[open]').length===2");
    await checkInset('dialog[role="alertdialog"]');
    await escape();
    await waitFor("document.querySelectorAll('dialog[open]').length===1");
    await escape();
    await waitFor("!document.querySelector('dialog[open]')");
    await click("#open-drawer");
    await waitFor("!!document.querySelector('dialog[open]')");
    await checkInset("dialog[open]");
    await click('button[aria-label="Drawer menu"]');
    await check("[role=menu]");
    await escape();
    await waitFor(
      "!document.querySelector('[role=menu]') && !!document.querySelector('dialog[open]')",
    );
    await click("#close-drawer");
    await waitFor("!document.querySelector('dialog[open]')");
    console.log(
      "Fresh CLI consumer: 37 exports, Vite build, clipped table, viewport flip, dialog, nested popover, tooltip, modal toast, nested confirmation and drawer passed.",
    );
  });
} finally {
  await server?.close();
  await rm(root, {
    recursive: true,
    force: true,
    maxRetries: 5,
    retryDelay: 300,
  });
}
