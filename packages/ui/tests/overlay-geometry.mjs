import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  mkdtemp,
  mkdir,
  writeFile,
  readFile,
  rm,
  symlink,
} from "node:fs/promises";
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
  // The registry now includes Markdown dependencies. Reuse installed
  // workspace dependencies for the offline source-copy browser fixture.
  await symlink(
    fileURLToPath(new URL("../node_modules/", import.meta.url)),
    path.join(root, "node_modules"),
    "junction",
  );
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
  const [toastExample,setToastExample]=useState(0);
  const toastExamples=[
    {title:"Example inserted"},
    {title:"Changes saved",description:"Preferences updated.",variant:"outline"},
    {title:"Deployment complete",tone:"success",variant:"soft",icon:<svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6" stroke="currentColor" fill="none"/></svg>},
    {title:"The requested project settings have been successfully updated",description:"Your changes are now available to everyone in the workspace. Review the project settings for more details.",tone:"warning",icon:<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg>}
  ] as const;
  const [selected,setSelected]=useState("");
  const [labelSelections,setLabelSelections]=useState(0);
  const [labelClicks,setLabelClicks]=useState(0);
  const [bottomDrawer,setBottomDrawer]=useState(false);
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
    <Toast id="test-toast" {...toastExamples[toastExample]} open={toast} onOpenChange={setToast}/>
    <output id="selected">{selected}</output>
    <section id="variant-fixtures" style={{width:480,maxWidth:"100%",marginTop:40,display:"grid",gap:12}}>
      <label>Protected dropdown <Dropdown id="protected-dropdown" label="Protected dropdown" variant="outline" defaultValue="0" options={options} onClick={()=>setLabelClicks(n=>n+1)} onValueChange={()=>setLabelSelections(n=>n+1)}/></label>
      <output id="label-counts">{labelClicks}:{labelSelections}</output>
      <Input id="outline-input" aria-label="Outline input" variant="outline"/>
      <Textarea id="ghost-textarea" aria-label="Ghost textarea" variant="ghost" rows={2}/>
      <Select id="outline-select" label="Outline select" variant="outline" options={options}/>
      <DatePicker id="outline-date" label="Outline date" variant="outline"/>
      <TimePicker id="outline-time" label="Outline time" variant="outline"/>
      <Tabs id="variant-tabs" label="Variant tabs" variant="line" indicator="bottom" selectedStyle="ghost" iconPosition="top" fullWidth items={[{value:"first",label:"Workflows",icon:<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/></svg>,content:"First tab"},{value:"second",label:"Data",content:"Second tab"}]}/>
      <Card id="flat-card" variant="flat">Flat surface</Card>
      <Badge id="solid-badge" variant="solid" tone="success">Active</Badge>
      <Switch id="small-switch" label="Small" size="sm"/>
      <Switch id="large-switch" label="Large" size="lg"/>
      <RangeSlider id="range-fixture" label="Budget" defaultValue={[20,80]} step={5}/>
      <Calendar id="multi-calendar" numberOfMonths={2} defaultMonth="2026-12-01" navigation="dropdown" locale="en-US"/>
      {toastExamples.map((_,i)=><Button key={i} id={"toast-example-"+i} onClick={()=>{setToastExample(i);setToast(true)}}>Toast example {i}</Button>)}
      <Button id="open-bottom-drawer" onClick={()=>setBottomDrawer(true)}>Bottom drawer</Button>
      <Drawer title="Bottom drawer" open={bottomDrawer} onOpenChange={setBottomDrawer} side="bottom" size="lg"><Button onClick={()=>setBottomDrawer(false)}>Done</Button></Drawer>
    </section>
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
      new Set([...imports.values()].flat()).size,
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
    const menuFocusPaint = () =>
      evaluate(`(()=>{
        const e=document.activeElement,s=getComputedStyle(e);
        return {tag:e.tagName,role:e.getAttribute('role'),background:s.backgroundColor,
          shadow:s.boxShadow,border:s.border,outline:s.outlineStyle,font:s.font,decoration:s.textDecorationLine};
      })()`);
    const originalMenuPaint = await menuFocusPaint();
    for (const type of ["keyDown", "keyUp"])
      await send("Input.dispatchKeyEvent", {
        type,
        key: "Shift",
        code: "ShiftLeft",
        windowsVirtualKeyCode: 16,
      });
    assert.equal(
      await evaluate("document.documentElement.dataset.ssInput"),
      "pointer",
      "Modifier keys must not enable keyboard paint inside a pointer-opened menu",
    );
    assert.deepEqual(
      await menuFocusPaint(),
      originalMenuPaint,
      "Menu focus paint remains stable",
    );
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
    assert.equal(
      await evaluate("getComputedStyle(document.activeElement).outlineStyle"),
      "none",
      "Dropdown Escape focus",
    );
    assert.equal(
      await evaluate("document.documentElement.dataset.ssInput"),
      "pointer",
      "Escape restores pointer-opened trigger focus without switching modalities",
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
    assert.equal(
      await evaluate("getComputedStyle(document.activeElement).outlineStyle"),
      "none",
      "Nested popover Escape focus",
    );
    await evaluate(
      "Array.from(document.querySelectorAll('button')).find(b=>b.textContent==='Modal help').focus()",
    );
    await pause(120);
    assert.ok(
      await evaluate("!document.querySelector('[role=tooltip]:popover-open')"),
      "Automatic modal focus must not show a tooltip",
    );
    await evaluate("document.querySelector('#show-toast').focus()");
    for (const type of ["rawKeyDown", "keyUp"]) {
      await send("Input.dispatchKeyEvent", {
        type,
        key: "Tab",
        code: "Tab",
        windowsVirtualKeyCode: 9,
        modifiers: 8,
      });
    }
    await waitFor(
      visible("[role=tooltip]:popover-open"),
      "keyboard-focused modal tooltip",
    );
    await escape();
    await waitFor("!document.querySelector('[role=tooltip]:popover-open')");
    await click("#show-toast");
    await waitFor(
      "!!document.querySelector('dialog[open] [data-ss-toast-layer]:popover-open')",
      "toast in modal",
    );
    await evaluate(
      "document.querySelector('button[aria-label=\"Dismiss notification\"]').focus()",
    );
    await escape();
    await waitFor(
      "!document.querySelector('[data-ss-toast-layer]:popover-open')",
    );
    assert.ok(
      await evaluate("!!document.querySelector('dialog[open]')"),
      "Dismissing focused toast must not close the modal",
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
    await escape();
    await waitFor("!document.querySelector('dialog[open]')");
    await click("#protected-dropdown");
    await waitFor("!!document.querySelector('[role=listbox]:popover-open')");
    await click("[role=option]:nth-child(2)");
    await waitFor("!document.querySelector('[role=listbox]')");
    assert.equal(
      await evaluate("document.querySelector('#label-counts').textContent"),
      "1:1",
    );
    assert.equal(
      await evaluate("document.activeElement.id"),
      "protected-dropdown",
    );
    await evaluate("document.activeElement.blur()");
    for (const theme of ["light", "dark"]) {
      await evaluate(
        "document.documentElement.dataset.theme=" + JSON.stringify(theme),
      );
      await pause(180);
      const measurements = await evaluate(`(()=>{
        const style = (selector,pseudo) => getComputedStyle(document.querySelector(selector),pseudo);
        const fieldSelectors = ["#outline-input","#outline-select","#protected-dropdown","#outline-date button","#outline-time button"];
        const fields = fieldSelectors.map(selector=>({selector,background:style(selector).backgroundColor,shadow:style(selector).boxShadow,border:style(selector).borderTopColor,height:document.querySelector(selector).getBoundingClientRect().height}));
        const tab = document.querySelector('#variant-tabs [role=tab][aria-selected=true]');
        const tabStyle = getComputedStyle(tab);
        const labelStyle=getComputedStyle(tab.lastElementChild);
        return {fields,textarea:{background:style("#ghost-textarea").backgroundColor,shadow:style("#ghost-textarea").boxShadow},tab:{direction:tabStyle.flexDirection,background:tabStyle.backgroundColor,indicator:labelStyle.textDecorationThickness,decoration:labelStyle.textDecorationLine,offset:parseFloat(labelStyle.textUnderlineOffset),icon:tab.querySelector("svg").getBoundingClientRect().height},flat:style("#flat-card").boxShadow,badge:style("#solid-badge").backgroundColor,switches:["#small-switch","#large-switch"].map(selector=>document.querySelector(selector).getBoundingClientRect().height),months:document.querySelectorAll('#multi-calendar [role=grid]').length};
      })()`);
      for (const field of measurements.fields) {
        assert.equal(
          field.background,
          "rgba(0, 0, 0, 0)",
          JSON.stringify(field),
        );
        assert.equal(field.shadow, "none", JSON.stringify(field));
        assert.notEqual(
          field.border,
          "rgba(0, 0, 0, 0)",
          JSON.stringify(field),
        );
        assert.ok(Math.abs(field.height - 36) < 1, JSON.stringify(field));
      }
      assert.equal(measurements.textarea.background, "rgba(0, 0, 0, 0)");
      assert.equal(measurements.textarea.shadow, "none");
      assert.equal(measurements.tab.direction, "column");
      assert.equal(measurements.tab.indicator, "1.5px");
      assert.equal(measurements.tab.decoration, "underline");
      assert.ok(measurements.tab.offset > 0 && measurements.tab.offset <= 4);
      assert.equal(measurements.tab.icon, 18);
      assert.notEqual(measurements.tab.background, "rgba(0, 0, 0, 0)");
      assert.equal(measurements.flat, "none");
      assert.notEqual(measurements.badge, "rgba(0, 0, 0, 0)");
      assert.deepEqual(measurements.switches, [20, 28]);
      assert.equal(measurements.months, 2);
    }
    await evaluate("document.querySelector('#range-fixture input').focus()");
    await send("Input.dispatchKeyEvent", {
      type: "keyDown",
      key: "ArrowRight",
      code: "ArrowRight",
      windowsVirtualKeyCode: 39,
    });
    await send("Input.dispatchKeyEvent", {
      type: "keyUp",
      key: "ArrowRight",
      code: "ArrowRight",
      windowsVirtualKeyCode: 39,
    });
    await waitFor(
      "document.querySelector('#range-fixture input').value==='25'",
    );
    await click("#open-bottom-drawer");
    await waitFor("!!document.querySelector('dialog[open]')");
    const drawerBounds = await evaluate(
      "(()=>{const r=document.querySelector('dialog[open]').getBoundingClientRect();return {left:r.left,width:r.width,bottom:r.bottom,height:r.height,viewport:[document.documentElement.clientWidth,document.documentElement.clientHeight]}})()",
    );
    assert.ok(
      Math.abs(drawerBounds.left) < 1 &&
        Math.abs(drawerBounds.width - drawerBounds.viewport[0]) < 1 &&
        Math.abs(drawerBounds.bottom - drawerBounds.viewport[1]) < 1,
      JSON.stringify(drawerBounds),
    );
    assert.equal(drawerBounds.height, 480);
    await escape();
    await waitFor("!document.querySelector('dialog[open]')");
    for (const [width, height] of [
      [1440, 900],
      [390, 844],
    ]) {
      await send("Emulation.setDeviceMetricsOverride", {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: false,
      });
      for (const theme of ["light", "dark"]) {
        await evaluate(
          "document.documentElement.dataset.theme=" + JSON.stringify(theme),
        );
        let compactHeight;
        for (let example = 0; example < 4; example++) {
          // Activate the fixture directly: the viewport may be scrolled to
          // a clipped control after changing device metrics.
          await evaluate(
            "document.querySelector('#toast-example-" + example + "').click()",
          );
          await waitFor(
            "!!document.querySelector('#test-toast:popover-open')",
            "toast fixture " + width + " " + theme + " " + example,
          );
          const geometry = await evaluate(`(()=>{
            const toast=document.querySelector('#test-toast').firstElementChild;
            const rect=toast.getBoundingClientRect();
            const content=toast.querySelector(':scope > div');
            const title=content.querySelector('strong');
            const description=content.querySelector('p');
            const close=toast.querySelector('button');
            const icon=toast.querySelector(':scope > span');
            const centerY=el=>{const r=el.getBoundingClientRect();return (r.top+r.bottom)/2};
            const parts=[content,close,icon].filter(Boolean);
            return {
              height:rect.height,
              aligned:parts.every(el=>Math.abs(centerY(el)-centerY(toast))<1),
              inset:rect.right-close.getBoundingClientRect().right,
              leftInset:(icon??content).getBoundingClientRect().left-rect.left,
              overflow:rect.left<0||rect.right>innerWidth+1||content.scrollWidth>content.clientWidth+1,
              weight:getComputedStyle(title).fontWeight,
              iconSize:icon?.getBoundingClientRect().width,
              closeSize:close.getBoundingClientRect().height,
              gap:description?description.getBoundingClientRect().top-title.getBoundingClientRect().bottom:null,
              titleHeight:title.getBoundingClientRect().height,
              lineHeight:parseFloat(getComputedStyle(title).lineHeight),
            };
          })()`);
          const context = JSON.stringify({ width, theme, example, geometry });
          assert.ok(geometry.aligned, context);
          assert.ok(!geometry.overflow, context);
          assert.ok(Math.abs(geometry.inset - geometry.leftInset) < 1, context);
          assert.equal(geometry.weight, "550", context);
          assert.ok(Math.abs(geometry.closeSize - 30) < 1, context);
          if (example === 0) {
            compactHeight = geometry.height;
            assert.ok(compactHeight <= 52, context);
          }
          if (example === 1 || example === 3) {
            assert.ok(geometry.height > compactHeight, context);
            assert.ok(Math.abs(geometry.gap - 3) < 1, context);
          }
          if (example === 2 || example === 3)
            assert.equal(geometry.iconSize, 18, context);
          if (example === 2)
            assert.ok(Math.abs(geometry.height - compactHeight) < 1, context);
          if (example === 3)
            assert.ok(geometry.titleHeight > geometry.lineHeight, context);
          await click('#test-toast button[aria-label="Dismiss notification"]');
          await waitFor("!document.querySelector('#test-toast:popover-open')");
        }
      }
    }
    console.log(
      "Toast geometry: compact title, description, optional icon, wrapped content, both themes and viewport widths passed.",
    );
    console.log(
      "Fresh CLI consumer: 43 exports, Vite build, nested overlays, label activation protection, field variants in both themes, tab icons/indicators, compact switch sizes, multi-month calendar, range slider keyboard interaction and bottom drawer passed.",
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
