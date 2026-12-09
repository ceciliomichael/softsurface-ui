import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  access,
  mkdir,
  mkdtemp,
  readFile,
  rm,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  checkPinchZoom,
  pause,
  setCodeEditorValue,
  withBrowser,
} from "./browser.mjs";

const url = process.env.DOCS_URL || "http://localhost:3100";
await withBrowser(async ({ send, evaluate, waitFor, click }) => {
  await send("Page.navigate", { url: url + "/#chart-playground" });
  await waitFor("!!document.querySelector('svg[data-diagram-kind=xy]')");
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 700,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await send("Emulation.setTouchEmulationEnabled", {
    enabled: true,
    maxTouchPoints: 2,
  });
  await pause(200);
  await evaluate(
    "document.querySelector('button[aria-label=\"Preview only\"]').click()",
  );
  await waitFor(
    "document.querySelector('[data-workspace]').dataset.mode==='preview'",
  );
  await evaluate(
    "document.querySelector('main .preview button[aria-label=\"Fit and center\"]').click()",
  );
  await pause(150);
  await checkPinchZoom(
    { send, evaluate, waitFor },
    "main .preview svg[data-diagram-kind=xy]",
  );
  await evaluate(
    "document.querySelector('main .preview button[aria-label=\"Expand diagram\"]').click()",
  );
  await waitFor(
    "!!document.querySelector('dialog[open] svg[data-diagram-kind=xy]')",
  );
  await pause(150);
  await checkPinchZoom(
    { send, evaluate, waitFor },
    "dialog[open] svg[data-diagram-kind=xy]",
  );
  await evaluate(
    "document.querySelector('dialog[open] button[aria-label=\"Close dialog\"]').click()",
  );
  await waitFor("!document.querySelector('dialog[open]')");
  await send("Emulation.setTouchEmulationEnabled", { enabled: false });
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await pause(200);
  await evaluate(
    "document.querySelector('button[aria-label=\"Split view\"]').click()",
  );
  await click('button[aria-label="Chart colors"]');
  await waitFor(
    "!!document.querySelector('button[aria-label^=\"Requests color:\"]')",
  );
  assert.ok(
    await evaluate(`(()=>{
    const buttons=[...document.querySelectorAll('button[aria-label$=" color: #527DAD"],button[aria-label^="Requests color:"]')];
    return buttons.length>0&&buttons.every(button=>{
      let parent=button.parentElement;
      while(parent&&getComputedStyle(parent).overflow!=='auto') parent=parent.parentElement;
      if(!parent)return false;
      const a=button.getBoundingClientRect(),b=parent.getBoundingClientRect();
      return a.top-b.top>=3&&b.right-a.right>=3&&b.bottom-a.bottom>=3&&a.left-b.left>=3;
    });
  })()`),
    "Color picker button shadows must not touch the scroll clipping boundary",
  );
  await click('button[aria-label^="Requests color:"]');
  await waitFor(
    "!!document.querySelector('input[aria-label=\"HEX color value\"]')",
  );
  await evaluate(
    `(()=>{const input=document.querySelector('input[aria-label="HEX color value"]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'#b45309');input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));})()`,
  );
  await evaluate(
    `document.querySelector('input[aria-label="HEX color value"]').dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true}))`,
  );
  await waitFor(
    "document.querySelector('[data-code-editor][aria-label=\"Chart source\"] .view-lines')?.textContent.includes('color:#b45309')",
  );
  await waitFor(
    "getComputedStyle(document.querySelector('[data-chart-legend=Requests] rect')).fill==='rgb(180, 83, 9)'",
  );
  await evaluate(
    `document.querySelector('input[aria-label="HEX color value"]').dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true}))`,
  );
  await click('button[aria-label="Chart colors"]');
  await send("Browser.grantPermissions", {
    origin: new URL(url).origin,
    permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"],
  });
  await click('main .preview button[aria-label="Copy as image"]');
  await waitFor(
    "!!document.querySelector('main .preview button[aria-label=\"Image copied\"]')",
  );
  // Bars and legend swatches intentionally use partial fill opacity.
  assert.ok(
    await evaluate(`(async()=>{
    const swatch=document.querySelector('[data-chart-legend=Requests] rect');
    const style=getComputedStyle(swatch), background=getComputedStyle(swatch.closest('svg').parentElement).backgroundColor;
    const sample=document.createElement('canvas');sample.width=sample.height=1;
    const paint=sample.getContext('2d');paint.fillStyle=background;paint.fillRect(0,0,1,1);
    paint.globalAlpha=Number(style.fillOpacity);paint.fillStyle=style.fill;paint.fillRect(0,0,1,1);
    const expected=paint.getImageData(0,0,1,1).data;
    const item=(await navigator.clipboard.read()).find(item=>item.types.includes('image/png'));
    const image=await createImageBitmap(await item.getType('image/png'));
    const canvas=document.createElement('canvas');canvas.width=image.width;canvas.height=image.height;
    const context=canvas.getContext('2d');context.drawImage(image,0,0);
    const pixels=context.getImageData(0,0,canvas.width,canvas.height).data;
    for(let i=0;i<pixels.length;i+=4)if([0,1,2,3].every(c=>Math.abs(pixels[i+c]-expected[c])<=1))return true;
    return false;
  })()`),
  );
  // Exercise the shared download path with a real oversized Gantt chart.
  // Its source title also contains characters that are invalid in filenames.
  await evaluate(
    `document.querySelector('button[aria-label="Chart preset"]').click()`,
  );
  await waitFor(
    `!!document.querySelector('[role=listbox][aria-label="Chart preset"]')`,
  );
  await evaluate(
    `[...document.querySelectorAll('[role=listbox][aria-label="Chart preset"] [role=option]')].find(el=>el.textContent.includes('Gantt')).click()`,
  );
  await waitFor(
    `!!document.querySelector('main .preview svg[data-diagram-kind="gantt"]')`,
  );
  const source = [
    "gantt",
    "title Export: timeline / 2026",
    "dateFormat YYYY-MM-DD",
    "section Tasks",
    ...Array.from(
      { length: 65 },
      (_, i) => "Task " + (i + 1) + " : t" + i + ", 2026-01-01, 1d",
    ),
  ].join("\n");
  await setCodeEditorValue({ send, evaluate, waitFor }, "Chart source", source);
  await evaluate("document.documentElement.dataset.theme='dark'");
  await waitFor(
    `document.querySelectorAll('main .preview [data-timeline-task]').length===65`,
  );
  const natural = await evaluate(`(()=>{
    const svg=document.querySelector('main .preview svg[data-diagram-kind="gantt"]');
    return {width:svg.viewBox.baseVal.width,height:svg.viewBox.baseVal.height,background:getComputedStyle(svg.parentElement).backgroundColor};
  })()`);
  assert.ok(
    natural.height > 2048 && natural.height > natural.width,
    JSON.stringify(natural),
  );
  const downloads = await mkdtemp(path.join(tmpdir(), "ss-chart-png-"));
  try {
    await send("Browser.setDownloadBehavior", {
      behavior: "allow",
      downloadPath: downloads,
    });
    await click('main .preview button[aria-label="Save image"]');
    await waitFor(
      `!!document.querySelector('dialog[open] input[placeholder$=".png"]')`,
    );
    assert.match(
      await evaluate(
        `document.querySelector('dialog[open] input[placeholder$=".png"]').placeholder`,
      ),
      /^\d{8}_\d{6}_gantt_chart\.png$/,
    );
    await click('dialog[open] input[placeholder$=".png"]');
    await send("Input.insertText", { text: "Export: timeline / 2026" });
    await click('dialog[open] button[type="submit"]');
    await waitFor(
      `!document.querySelector('dialog[open] input[placeholder$=".png"]')`,
    );
    let png;
    for (let i = 0; i < 100; i++) {
      try {
        png = await readFile(
          path.join(downloads, "Export- timeline - 2026.png"),
        );
        break;
      } catch (error) {
        if (error.code !== "ENOENT") throw error;
        await pause(100);
      }
    }
    assert.ok(png, "Expected sanitized title-based PNG download");
    assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
    assert.equal(png.readUInt32BE(20), 4096);
    assert.equal(
      png.readUInt32BE(16),
      Math.round((natural.width * 4096) / natural.height),
    );
    const sample = await evaluate(`(async()=>{
      const bytes=Uint8Array.from(atob(${JSON.stringify(png.toString("base64"))}),c=>c.charCodeAt(0));
      const image=await createImageBitmap(new Blob([bytes],{type:'image/png'}));
      const canvas=document.createElement('canvas');
      canvas.width=image.width;canvas.height=image.height;
      const context=canvas.getContext('2d');context.drawImage(image,0,0);
      const corner=Array.from(context.getImageData(0,0,1,1).data);
      const expected=document.createElement('canvas').getContext('2d');
      expected.fillStyle=${JSON.stringify(natural.background)};
      expected.fillRect(0,0,1,1);
      const background=Array.from(expected.getImageData(0,0,1,1).data);
      const bottom=context.getImageData(0,image.height-90,image.width,80).data;
      return {corner,background,hasContent:bottom.some((value,i)=>value!==background[i%4])};
    })()`);
    assert.deepEqual(sample.corner, sample.background);
    assert.equal(sample.corner[3], 255);
    assert.ok(
      sample.corner[0] < 100 && sample.hasContent,
      JSON.stringify(sample),
    );
  } finally {
    await rm(downloads, { recursive: true, force: true });
  }
  for (const [id, kind] of [
    ["pie-chart", "pie"],
    ["gantt-chart", "gantt"],
    ["xy-chart", "xy"],
  ]) {
    await evaluate("location.hash=" + JSON.stringify(id));
    await waitFor(
      `!!document.querySelector('.customization-preview svg[data-diagram-kind=${kind}]')`,
    );
    const selector =
      ".customization-preview svg[data-diagram-kind=" + kind + "]";
    const colors = await evaluate(
      `[...document.querySelector(${JSON.stringify(selector)}).querySelectorAll('path,rect,polyline')].map(el=>[getComputedStyle(el).fill,getComputedStyle(el).stroke]).flat()`,
    );
    assert.ok(colors.includes("rgb(82, 125, 173)"), id);
    assert.ok(colors.includes("rgb(79, 148, 123)"), id);
    if (kind === "gantt")
      assert.ok(colors.includes("rgb(155, 121, 182)"), id + " milestone");
  }
  for (const [id, kind] of [
    ["area", "area"],
    ["donut", "donut"],
    ["scatter", "scatter"],
    ["radar", "radar"],
    ["histogram", "histogram"],
    ["heatmap", "heatmap"],
    ["box-plot", "boxplot"],
    ["funnel", "funnel"],
    ["waterfall", "waterfall"],
    ["treemap", "treemap"],
    ["bubble", "bubble"],
    ["gauge", "gauge"],
  ]) {
    await evaluate("location.hash=" + JSON.stringify(id + "-chart"));
    const selector =
      ".customization-preview svg[data-diagram-kind=" + kind + "]";
    await waitFor("!!document.querySelector(" + JSON.stringify(selector) + ")");
    for (const theme of ["light", "dark"]) {
      await evaluate(
        "document.documentElement.dataset.theme=" + JSON.stringify(theme),
      );
      const info = await evaluate(
        `(()=>{const svg=document.querySelector(${JSON.stringify(selector)});const b=svg.viewBox.baseVal;return {width:b.width,height:b.height,marks:svg.querySelectorAll('rect,path,circle,polygon,polyline').length,valid:!/(NaN|Infinity)/.test(svg.outerHTML),colors:[...svg.querySelectorAll('rect,path,circle,polygon,polyline')].flatMap(el=>[getComputedStyle(el).fill,getComputedStyle(el).stroke])};})()`,
      );
      assert.ok(
        info.width > 0 && info.height > 0 && info.marks > 0 && info.valid,
        kind + " " + theme,
      );
      assert.ok(
        info.colors.includes("rgb(82, 125, 173)"),
        kind + " " + theme + " palette",
      );
    }
  }
});
const playground = fileURLToPath(
  new URL("../../../apps/playground/", import.meta.url),
);
const cli = fileURLToPath(
  new URL("../../cli/bin/softsurface-ui.mjs", import.meta.url),
);
for (const [name, file] of [
  ["xy-chart", "XYChart"],
  ["pie-chart", "PieChart"],
  ["gantt-chart", "GanttChart"],
  ["area-chart", "AreaChart"],
  ["donut-chart", "DonutChart"],
  ["scatter-chart", "ScatterChart"],
  ["radar-chart", "RadarChart"],
  ["histogram-chart", "HistogramChart"],
  ["heatmap-chart", "HeatmapChart"],
  ["box-plot-chart", "BoxPlotChart"],
  ["funnel-chart", "FunnelChart"],
  ["waterfall-chart", "WaterfallChart"],
  ["treemap-chart", "TreemapChart"],
  ["bubble-chart", "BubbleChart"],
  ["gauge-chart", "GaugeChart"],
]) {
  const root = await mkdtemp(path.join(playground, ".ss-chart-"));
  try {
    await mkdir(path.join(root, "src"));
    await writeFile(
      path.join(root, "package.json"),
      JSON.stringify({ name: "chart-consumer", private: true, type: "module" }),
    );
    execFileSync(process.execPath, [cli, "init"], { cwd: root, stdio: "pipe" });
    const output = execFileSync(process.execPath, [cli, "add", name], {
      cwd: root,
      encoding: "utf8",
    });
    assert.doesNotMatch(output, /npm install/);
    await access(
      path.join(root, "src/components/ui/components/charts", file + ".tsx"),
    );
    await access(
      path.join(root, "src/components/ui/components/diagram/Diagram.tsx"),
    );
  } finally {
    await rm(root, {
      recursive: true,
      force: true,
      maxRetries: 5,
      retryDelay: 300,
    });
  }
}
console.log(
  "Chart playground color editing, colored PNG export, 15 chart customization previews and independent CLI installs verified.",
);
