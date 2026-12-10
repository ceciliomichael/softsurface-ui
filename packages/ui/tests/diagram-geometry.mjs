// Native diagram browser regression and standalone CLI consumer build.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build, createServer } from "vite";
import {
  checkPinchZoom,
  pause,
  setCodeEditorValue,
  withBrowser,
} from "./browser.mjs";

const docsUrl = process.env.DOCS_URL || "http://localhost:3100";
const svgSelector = "main .preview svg[data-diagram-kind]";
const orientedBounds = `
const rect = el => {
  const b = el.getBBox(), m = el.getScreenCTM();
  return [[b.x,b.y],[b.x+b.width,b.y],[b.x+b.width,b.y+b.height],[b.x,b.y+b.height]].map(([x,y])=>new DOMPoint(x,y).matrixTransform(m));
};
const overlaps = (a,b) => [a,b].every(poly=>[0,1].every(i=>{
  const p=poly[i],q=poly[i+1],length=Math.hypot(q.x-p.x,q.y-p.y);
  if(!length)return true;
  const x=(q.y-p.y)/length,y=(p.x-q.x)/length;
  const project=point=>point.x*x+point.y*y;
  const aa=a.map(project),bb=b.map(project);
  return Math.min(Math.max(...aa),Math.max(...bb))-Math.max(Math.min(...aa),Math.min(...bb))>.5;
}));
`;
const families = [
  ["Flowchart", "flowchart"],
  ["Complex flowchart", "flowchart"],
  ["Class diagram", "class"],
  ["State diagram", "state"],
  ["Activity diagram", "activity"],
  ["Activity loops", "activity"],
  ["Parallel activities", "activity"],
  ["Activity swimlanes", "activity"],
  ["Deployment diagram", "deployment"],
  ["Use case", "usecase"],
  ["Sequence", "sequence"],
  ["Entity relationship", "er"],
  ["Data flow (Level 0)", "dfd"],
  ["Data flow (Level 1)", "dfd"],
  ["Data flow (Level 2)", "dfd"],
  ["Mindmap", "mindmap"],
  ["Gantt", "gantt"],
  ["Pie chart", "pie"],
  ["XY chart", "xy"],
];

await withBrowser(async ({ send, evaluate, waitFor, click, escape }) => {
  async function downloadImage(scope, filename) {
    const directory = await mkdtemp(path.join(tmpdir(), "ss-diagram-png-"));
    try {
      await send("Browser.setDownloadBehavior", {
        behavior: "allow",
        downloadPath: directory,
      });
      const expected = await evaluate(`(()=>{
        const box=document.querySelector(${JSON.stringify(scope + " svg[data-diagram-kind]")}).viewBox.baseVal;
        const scale=Math.min(2,4096/Math.max(box.width,box.height));
        return [Math.round(box.width*scale),Math.round(box.height*scale)];
      })()`);
      await click(
        scope +
          ' button[aria-label="Save image"], ' +
          scope +
          ' button[aria-label="Save image again"]',
      );
      await waitFor(
        `!!document.querySelector('dialog[open] input[placeholder$=".png"]')`,
      );
      const hint = await evaluate(
        `document.querySelector('dialog[open] input[placeholder$=".png"]').placeholder`,
      );
      assert.match(hint, /^\d{8}_\d{6}_[a-z_]+\.png$/);
      await click('dialog[open] input[placeholder$=".png"]');
      await send("Input.insertText", { text: filename });
      await click('dialog[open] button[type="submit"]');
      await waitFor(
        `!document.querySelector('dialog[open] input[placeholder$=".png"]')`,
      );
      let png;
      for (let i = 0; i < 100; i++) {
        try {
          png = await readFile(path.join(directory, filename));
          break;
        } catch (error) {
          if (error.code !== "ENOENT") throw error;
          await pause(100);
        }
      }
      assert.ok(png, "Expected downloaded file: " + filename);
      assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
      assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], expected);
      assert.ok(Math.max(...expected) <= 4096);
      return png;
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  }
  await send("Page.navigate", { url: docsUrl + "/#diagram-playground" });
  await waitFor(
    "!!document.querySelector('[data-code-editor][aria-label=\"Diagram source\"][data-ready=true]')",
  );
  async function preset(label, kind) {
    const chart = ["gantt", "pie", "xy"].includes(kind);
    const control = chart ? "Chart preset" : "Diagram preset";
    const page = chart ? "chart-playground" : "diagram-playground";
    await evaluate(`if(location.hash!=='#${page}') location.hash='#${page}'`);
    await waitFor(
      `!!document.querySelector('button[aria-label="${control}"]')`,
    );
    await evaluate(
      `document.querySelector('button[aria-label="${control}"]').click()`,
    );
    const option = `[...document.querySelectorAll('[role=listbox][aria-label="${control}"] [role=option]')].find(el=>el.firstElementChild?.textContent.trim()===${JSON.stringify(label)})`;
    await waitFor("!!(" + option + ")", label + " preset option");
    await evaluate(option + ".click()");
    await waitFor(
      `document.querySelector('button[aria-label="${control}"]').textContent.trim()===${JSON.stringify(label)}`,
    );
    await waitFor(
      `document.querySelector(${JSON.stringify(svgSelector)})?.dataset.diagramKind===${JSON.stringify(kind)}`,
    );
  }
  async function checkWheelZoom(selector) {
    const measure = () =>
      evaluate(`(()=>{
      const svg=document.querySelector(${JSON.stringify(selector)});
      const viewport=svg.closest('[aria-label="Diagram canvas; scroll to pan"]'),rect=viewport.getBoundingClientRect(),box=svg.getBoundingClientRect();
      const x=rect.left+viewport.clientWidth*.45,y=rect.top+viewport.clientHeight*.45;
      return {x,y,scale:box.width/svg.viewBox.baseVal.width,svgX:(x-box.left)/box.width,svgY:(y-box.top)/box.height,left:viewport.scrollLeft,top:viewport.scrollTop,scrollWidth:viewport.scrollWidth,clientWidth:viewport.clientWidth,scrollHeight:viewport.scrollHeight,clientHeight:viewport.clientHeight,pageWidth:innerWidth,pageHeight:innerHeight,dpr:devicePixelRatio};
    })()`);
    const wheel = async (deltaY, modifiers = 2) => {
      const { x, y } = await measure();
      await send("Input.dispatchMouseEvent", {
        type: "mouseWheel",
        x,
        y,
        deltaX: 0,
        deltaY,
        modifiers,
      });
      await pause(180);
      return measure();
    };
    const before = await measure();
    const after = await wheel(-200);
    assert.ok(after.scale > before.scale, JSON.stringify({ before, after }));
    assert.equal(after.pageWidth, before.pageWidth);
    assert.equal(after.pageHeight, before.pageHeight);
    assert.equal(after.dpr, before.dpr);
    const zoomText = await evaluate(
      `document.querySelector(${JSON.stringify(selector)}).closest('[aria-label="Diagram canvas; scroll to pan"]').parentElement.querySelector('[aria-live="polite"]')?.textContent`,
    );
    assert.equal(zoomText, Math.round(after.scale * 100) + "%");
    // Both axes retain the cursor anchor even when the diagram fits.
    assert.ok(
      Math.abs(after.svgX - before.svgX) < 0.01 &&
        Math.abs(after.svgY - before.svgY) < 0.01,
      JSON.stringify({ before, after }),
    );
    const out = await wheel(100);
    assert.ok(out.scale < after.scale);
    const normal = await wheel(80, 0);
    assert.ok(Math.abs(normal.scale - out.scale) < 0.002);
    assert.ok(normal.svgY > out.svgY, JSON.stringify({ out, normal }));
    const events = await evaluate(`(()=>{
      const svg=document.querySelector(${JSON.stringify(selector)}),target=svg.closest('[aria-label="Diagram canvas; scroll to pan"]');
      const dispatch=(element,ctrlKey)=>!element.dispatchEvent(new WheelEvent('wheel',{bubbles:true,cancelable:true,ctrlKey,deltaY:20}));
      return {inside:dispatch(target,true),normal:dispatch(target,false),outside:dispatch(document.body,true)};
    })()`);
    assert.deepEqual(events, { inside: true, normal: true, outside: false });
    assert.equal(normal.scrollWidth, normal.clientWidth);
    assert.equal(normal.scrollHeight, normal.clientHeight);
    assert.equal(normal.left, 0);
    assert.equal(normal.top, 0);
    // Holding Space after focusing the canvas must pan rather than scroll
    // the page, while the same key in the source editor remains editable.
    const viewportExpression = `document.querySelector(${JSON.stringify(selector)}).closest('[aria-label="Diagram canvas; scroll to pan"]')`;
    const focusPaint = () =>
      evaluate(`(()=>{
      const v=${viewportExpression}, z=v.parentElement.querySelector('[aria-live="polite"]'),s=getComputedStyle(z);
      return {marker:getComputedStyle(v,'::after').content,outline:getComputedStyle(v).outlineStyle,decoration:s.textDecorationLine,font:s.font,color:s.color};
    })()`);
    await evaluate(
      `(()=>{const v=${viewportExpression};v.focus({preventScroll:true});})()`,
    );
    const originalPaint = await focusPaint();
    assert.equal(originalPaint.decoration, "none");
    assert.equal(originalPaint.marker, "none");
    const start = await measure();
    const key = {
      key: " ",
      code: "Space",
      windowsVirtualKeyCode: 32,
      nativeVirtualKeyCode: 32,
    };
    await send("Input.dispatchMouseEvent", {
      type: "mouseMoved",
      x: start.x,
      y: start.y,
    });
    await send("Input.dispatchKeyEvent", { type: "keyDown", ...key });
    await waitFor(`${viewportExpression}.dataset.spaceHeld==='true'`);
    assert.deepEqual(
      await focusPaint(),
      originalPaint,
      "Space must not decorate the zoom readout or canvas",
    );
    await send("Input.dispatchMouseEvent", {
      type: "mousePressed",
      button: "left",
      buttons: 1,
      x: start.x,
      y: start.y,
      clickCount: 1,
    });
    await waitFor(`${viewportExpression}.dataset.dragging==='true'`);
    assert.deepEqual(
      await focusPaint(),
      originalPaint,
      "Space drag must preserve informational zoom typography",
    );
    await send("Input.dispatchMouseEvent", {
      type: "mouseMoved",
      button: "left",
      buttons: 1,
      x: start.x - 60,
      y: start.y - 60,
    });
    await send("Input.dispatchMouseEvent", {
      type: "mouseReleased",
      button: "left",
      buttons: 0,
      x: start.x - 60,
      y: start.y - 60,
      clickCount: 1,
    });
    await send("Input.dispatchKeyEvent", { type: "keyUp", ...key });
    await waitFor(
      `!${viewportExpression}.hasAttribute('data-space-held')&&!${viewportExpression}.hasAttribute('data-dragging')`,
    );
    const panned = await measure();
    assert.ok(
      panned.svgX > start.svgX && panned.svgY > start.svgY,
      JSON.stringify({ start, panned }),
    );
    assert.deepEqual(
      await focusPaint(),
      originalPaint,
      "Pointer navigation must leave focus paint unchanged",
    );
  }
  for (const [label, kind] of families) {
    await preset(label, kind);
    const geometry = await evaluate(`(()=>{
      const svg=document.querySelector(${JSON.stringify(svgSelector)});
      const nodes=[...svg.querySelectorAll('[data-node-id]')];
      const labels=[...svg.querySelectorAll('[data-edge-label],[data-multiplicity]')];
      ${orientedBounds}
      let intersections=0;
      for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++)if(overlaps(rect(nodes[i]),rect(nodes[j])))intersections++;
      for(const label of labels)for(const node of nodes)if(overlaps(rect(label),rect(node)))intersections++;
      for(let i=0;i<labels.length;i++)for(let j=i+1;j<labels.length;j++)if(overlaps(rect(labels[i]),rect(labels[j])))intersections++;
      return {intersections,invalid:/NaN|Infinity/.test(svg.innerHTML),pageOverflow:document.documentElement.scrollWidth-document.documentElement.clientWidth};
    })()`);
    assert.equal(geometry.invalid, false, label);
    assert.equal(geometry.intersections, 0, label);
    assert.ok(geometry.pageOverflow <= 1, label);
    if (
      [
        "class",
        "state",
        "activity",
        "deployment",
        "usecase",
        "sequence",
      ].includes(kind)
    ) {
      assert.ok(
        await evaluate(`(()=>{
        const svg=document.querySelector(${JSON.stringify(svgSelector)});
        return [...svg.querySelectorAll('[data-edge-label],[data-multiplicity]')].every(group=>!!group.querySelector('text')&&(!group.querySelector('rect')||(svg.dataset.diagramKind==='activity'&&['Yes','No'].includes(group.textContent)&&group.dataset.tone===(group.textContent==='Yes'?'success':'danger'))));
      })()`),
        label + " plain relationship notation",
      );
    }
    if (kind === "er") {
      assert.ok(
        await evaluate(`(()=>{
          const svg=document.querySelector(${JSON.stringify(svgSelector)});
          const labels=[...svg.querySelectorAll('[data-edge-label]')];
          return labels.length>0&&labels.every(group=>group.dataset.labelStyle==='badge'&&!!group.querySelector('rect')&&!!group.querySelector('text'))&&!!svg.querySelector('[data-entity-key="PK"]');
        })()`),
        "ER relationship cards and entity key indicators",
      );
    }
    const markers = await evaluate(`(()=>{
      const svg=document.querySelector(${JSON.stringify(svgSelector)});
      const sizes=['arrow','open','triangle','diamond','filled-diamond'].map(name=>{
        const marker=svg.querySelector('marker[id$="-'+name+'"]');
        const shape=marker.querySelector('path'),box=shape.getBBox(),style=getComputedStyle(shape);
        // Round caps and joins extend the geometric bounds by a full stroke
        // width. Compare the painted bounds, not just the path coordinates.
        const stroke=style.stroke==='none'?0:parseFloat(style.strokeWidth);
        return {width:box.width+stroke,height:box.height+stroke,tip:box.x+box.width,units:marker.getAttribute('markerUnits')};
      });
      return sizes;
    })()`);
    assert.deepEqual(
      markers,
      [10, 10, 10, 12, 12].map((width) => ({
        width,
        height: 10,
        tip: 19,
        units: "userSpaceOnUse",
      })),
      label + " painted marker dimensions",
    );
    const badDashes = await evaluate(`(()=>{
      const svg=document.querySelector(${JSON.stringify(svgSelector)});
      const bad=[];
      for(const edge of svg.querySelectorAll('[data-edge-from]')){
        const style=getComputedStyle(edge);
        if(style.strokeDasharray!=='5px, 4px')continue;
        const end=edge.getAttribute('marker-end'),start=edge.getAttribute('marker-start');
        const markerFor=ref=>ref&&svg.querySelector('marker[id="'+ref.slice(5,-1)+'"]');
        const supported=marker=>marker&&['arrow','open','triangle','diamond','filled-diamond'].some(name=>marker.id.endsWith('-'+name));
        const target=markerFor(end),source=markerFor(start);
        const marker=supported(target)?target:supported(source)?source:null;
        if(!marker)continue;
        const closed=['triangle','diamond','filled-diamond'].some(name=>marker.id.endsWith('-'+name));
        const back=closed?marker.querySelector('path').getBBox().width:0;
        const atEnd=marker===target;
        const contact=atEnd?Math.max(0,edge.getTotalLength()-back):back;
        const offset=parseFloat(style.strokeDashoffset);
        const phase=((contact+offset)%9+9)%9;
        const expected=atEnd?5:0;
        const error=Math.min(Math.abs(phase-expected),Math.abs(phase-expected+9),Math.abs(phase-expected-9));
        if(!Number.isFinite(offset)||error>.02)bad.push({from:edge.dataset.edgeFrom,to:edge.dataset.edgeTo,phase,expected,offset});
      }
      return bad;
    })()`);
    assert.deepEqual(badDashes, [], label + " full terminal dash alignment");
    const attachments = await evaluate(`(()=>{
      const svg=document.querySelector(${JSON.stringify(svgSelector)});
      const results=[];
      const find=(attribute,id)=>[...svg.querySelectorAll('['+attribute+']')].find(e=>e.getAttribute(attribute)===id);
      const pointAtEnd=(edge,start)=>{
        const length=edge.getTotalLength(),end=edge.getPointAtLength(start?0:length);
        const markerId=edge.getAttribute(start?'marker-start':'marker-end');
        const marker=markerId&&svg.querySelector('marker[id="'+markerId.slice(5,-1)+'"]');
        const inset=marker?19-marker.refX.baseVal.value:0;
        if(!inset)return end;
        const near=edge.getPointAtLength(start?Math.min(.1,length):Math.max(0,length-.1));
        const distance=Math.hypot(end.x-near.x,end.y-near.y);
        return {x:end.x+(end.x-near.x)*inset/distance,y:end.y+(end.y-near.y)*inset/distance};
      };
      const distanceTo=(shape,edge,point)=>{
        const local=new DOMPoint(point.x,point.y).matrixTransform(shape.getCTM().inverse().multiply(edge.getCTM()));
        const length=shape.getTotalLength();
        let distance=Infinity;
        const steps=Math.max(1,Math.ceil(length/.5));
        for(let i=0;i<=steps;i++){
          const p=shape.getPointAtLength(length*i/steps);
          distance=Math.min(distance,Math.hypot(p.x-local.x,p.y-local.y));
        }
        return distance;
      };
      for(const edge of svg.querySelectorAll('[data-edge-from],[data-timeline-from]')){
        for(const start of [true,false]){
          const id=start?(edge.dataset.edgeFrom??edge.dataset.timelineFrom):(edge.dataset.edgeTo??edge.dataset.timelineTo);
          const node=find('data-node-id',id);
          const group=find('data-group-id',id);
          const task=find('data-timeline-task',id);
          const shapes=svg.dataset.diagramKind==='sequence'?[find('data-lifeline-id',id)]:node?.dataset.nodeType==='actor'?[node.querySelector('path')]:node?.dataset.nodeType==='end'?[node.querySelector('circle')]:node?.dataset.nodeType==='database'?[...node.querySelectorAll('path,ellipse')]:[(node??group??task)?.querySelector('rect,path,ellipse,circle')];
        const markerId=edge.getAttribute(start?'marker-start':'marker-end');
        const marker=markerId&&svg.querySelector('marker[id="'+markerId.slice(5,-1)+'"]');
        const tip=pointAtEnd(edge,start);
        const contacts=shapes.filter(Boolean).map(shape=>{
          const style=getComputedStyle(shape);
          const distance=distanceTo(shape,edge,tip);
          const border=style.stroke==='none'?0:parseFloat(style.strokeWidth)/2;
          const markerOutline=marker&&!marker.id.endsWith('-arrow')?parseFloat(getComputedStyle(marker.firstElementChild).strokeWidth)/2:0;
          const local=new DOMPoint(tip.x,tip.y).matrixTransform(shape.getCTM().inverse().multiply(edge.getCTM()));
          return {distance,expected:marker?border+markerOutline:0,inside:!!marker&&distance>.25&&shape.isPointInFill(local)&&style.fill!=='none'};
        });
        contacts.sort((a,b)=>a.distance-b.distance);
        const contact=contacts[0];
        results.push({from:edge.dataset.edgeFrom??edge.dataset.timelineFrom,to:edge.dataset.edgeTo??edge.dataset.timelineTo,start,...contact});
        }
      }
      return results;
    })()`);
    assert.ok(
      attachments.every(
        (endpoint) =>
          Number.isFinite(endpoint.distance) &&
          Math.abs(endpoint.distance - endpoint.expected) < 0.65 &&
          !endpoint.inside,
      ),
      label +
        " detached endpoints: " +
        JSON.stringify(
          attachments.filter(
            (endpoint) =>
              !Number.isFinite(endpoint.distance) ||
              Math.abs(endpoint.distance - endpoint.expected) >= 0.65 ||
              endpoint.inside,
          ),
        ),
    );
    const crossings = await evaluate(`(()=>{
      const svg=document.querySelector(${JSON.stringify(svgSelector)});
      const nodes=[...svg.querySelectorAll('[data-node-id]')].filter(node=>node.dataset.nodeType!=='actor');
      const failures=[];
      for(const edge of svg.querySelectorAll('[data-edge-from]')){
        const length=edge.getTotalLength();
        for(const node of nodes){
          if([edge.dataset.edgeFrom,edge.dataset.edgeTo].includes(node.dataset.nodeId))continue;
          const shape=node.querySelector('rect,path,ellipse,circle');
          if(!shape||getComputedStyle(shape).fill==='none')continue;
          const transform=shape.getCTM().inverse().multiply(edge.getCTM());
          const steps=Math.max(1,Math.ceil(length/2));
          for(let i=0;i<=steps;i++){
            const point=edge.getPointAtLength(length*i/steps);
            if(shape.isPointInFill(new DOMPoint(point.x,point.y).matrixTransform(transform))){
              failures.push({from:edge.dataset.edgeFrom,to:edge.dataset.edgeTo,node:node.dataset.nodeId});
              break;
            }
          }
        }
      }
      return failures;
    })()`);
    assert.deepEqual(
      crossings,
      [],
      label + " connectors through unrelated nodes",
    );
  }
  await preset("Class diagram", "class");
  // A phone-width preview on desktop must respond to the card width,
  // not the browser viewport.
  await click('button[aria-label="Preview width"]');
  await waitFor(
    "!!document.querySelector('[role=listbox][aria-label=\"Preview width\"]')",
  );
  await evaluate(
    '[...document.querySelectorAll(\'[role=listbox][aria-label="Preview width"] [role=option]\')].find(e=>e.textContent.includes("390px")).click()',
  );
  await pause(100);
  const phoneHeader = await evaluate(`(()=>{
    const canvas=document.querySelector('[aria-label="Diagram canvas; scroll to pan"]');
    const header=canvas.parentElement.firstElementChild;
    const title=header.querySelector(':scope > strong');
    const toolbar=title.nextElementSibling;
    const range=document.createRange();range.selectNodeContents(title);
    const h=header.getBoundingClientRect(), t=title.getBoundingClientRect(), b=toolbar.getBoundingClientRect();
    return {width:h.width,lines:range.getClientRects().length,separate:b.top>=t.bottom,contained:[...toolbar.children].every(child=>{const r=child.getBoundingClientRect();return r.left>=h.left-.5&&r.right<=h.right+.5;})};
  })()`);
  assert.ok(
    phoneHeader.width <= 390 &&
      phoneHeader.lines === 1 &&
      phoneHeader.separate &&
      phoneHeader.contained,
    JSON.stringify(phoneHeader),
  );
  await click('button[aria-label="Preview width"]');
  await waitFor(
    "!!document.querySelector('[role=listbox][aria-label=\"Preview width\"]')",
  );
  await evaluate(
    '[...document.querySelectorAll(\'[role=listbox][aria-label="Preview width"] [role=option]\')].find(e=>e.textContent.includes("Available width")).click()',
  );
  assert.equal(
    await evaluate("document.querySelectorAll('[data-multiplicity]').length"),
    2,
  );
  assert.ok(
    await evaluate(
      "!!document.querySelector('[data-multiplicity=\"0..*\"] text')&&!document.querySelector('[data-multiplicity=\"0..*\"] rect')",
    ),
  );
  const multiplicityGeometry = await evaluate(`(()=>{
    const svg=document.querySelector(${JSON.stringify(svgSelector)});
    const path=svg.querySelector('[data-edge-from="User"][data-edge-to="Order"]');
    const a=path.getPointAtLength(0),b=path.getPointAtLength(path.getTotalLength());
    const box=value=>{
      const group=svg.querySelector('[data-multiplicity="'+value+'"]');
      const text=group.querySelector('text'),bounds=text.getBBox();
      const matrix=path.getCTM().inverse().multiply(text.getCTM());
      return {top:new DOMPoint(bounds.x,bounds.y).matrixTransform(matrix).y,
        bottom:new DOMPoint(bounds.x+bounds.width,bounds.y+bounds.height).matrixTransform(matrix).y,
        right:new DOMPoint(bounds.x+bounds.width,bounds.y).matrixTransform(matrix).x};
    };
    const start=box('1'),end=box('0..*');
    return {straight:Math.abs(a.x-b.x)<.05&&!/[QC]/.test(path.getAttribute('d')),
      startGap:start.top-a.y,endGap:b.y-end.bottom,
      startSide:a.x-start.right,endSide:b.x-end.right};
  })()`);
  assert.ok(
    multiplicityGeometry.straight,
    JSON.stringify(multiplicityGeometry),
  );
  assert.ok(
    multiplicityGeometry.startGap >= 10 &&
      multiplicityGeometry.startGap <= 32 &&
      multiplicityGeometry.endGap >= 0 &&
      multiplicityGeometry.endGap <= 20,
    JSON.stringify(multiplicityGeometry),
  );
  assert.ok(
    multiplicityGeometry.startSide >= 1 &&
      multiplicityGeometry.startSide <= 12 &&
      multiplicityGeometry.endSide >= 1 &&
      multiplicityGeometry.endSide <= 12,
    JSON.stringify(multiplicityGeometry),
  );
  await preset("Gantt", "gantt");
  assert.ok(
    await evaluate(
      `(()=>{const svg=document.querySelector(${JSON.stringify(svgSelector)});const dates=[...svg.querySelectorAll('[data-timeline-date] text')];const boxes=dates.map(t=>t.getBBox());return dates.map(t=>t.textContent).join(',')===Array.from({length:14},(_,i)=>i+1).join(',')&&boxes.every((box,i)=>i===0||box.x>=boxes[i-1].x+boxes[i-1].width+4)&&svg.querySelector('[data-timeline-period="December 2026"]')&&svg.querySelectorAll('[data-weekend="true"] rect').length===4&&svg.textContent.includes("7d")&&svg.querySelectorAll('path[marker-end]').length===3&&[...svg.querySelectorAll('path[marker-end]')].every(path=>path.getAttribute('d').includes('Q'))&&svg.querySelector('[data-timeline-task="build"] title').textContent.includes('Duration: 7 days')&&svg.getBoundingClientRect().width/svg.viewBox.baseVal.width>=.99})()`,
    ),
  );
  await preset("XY chart", "xy");
  assert.equal(
    await evaluate("document.querySelectorAll('[data-chart-legend]').length"),
    2,
  );
  assert.ok(
    await evaluate(
      `document.querySelector(${JSON.stringify(svgSelector)}).textContent.includes("Requests")`,
    ),
  );
  await preset("Sequence", "sequence");
  assert.ok(
    await evaluate(
      `(()=>{const svg=document.querySelector(${JSON.stringify(svgSelector)});const edges=[...svg.querySelectorAll('[data-edge-from]')];return edges.length===4&&edges.every(edge=>edge.getAttribute('marker-end').endsWith(getComputedStyle(edge).strokeDasharray==='none'?'-arrow)':'-open)'))&&getComputedStyle(edges[0]).strokeDasharray==='none'&&getComputedStyle(edges[2]).strokeDasharray!=='none'&&[...svg.querySelectorAll('path')].some(path=>getComputedStyle(path).strokeDasharray==='4px, 5px'&&getComputedStyle(path).strokeWidth==='1px')})()`,
    ),
  );
  await preset("Complex flowchart", "flowchart");
  assert.equal(
    await evaluate(
      `getComputedStyle(document.querySelector('[data-node-id=Gateway] rect')).fill`,
    ),
    "rgb(255, 153, 102)",
  );
  assert.equal(
    await evaluate(
      `getComputedStyle(document.querySelector('[data-edge-from=Auth][data-edge-to=Gateway]')).stroke`,
    ),
    "rgb(255, 0, 0)",
  );
  const readable = await evaluate(
    `(()=>{const svg=document.querySelector(${JSON.stringify(svgSelector)});return svg.getBoundingClientRect().width/svg.viewBox.baseVal.width})()`,
  );
  assert.ok(readable >= 0.84, "large diagrams remain readable");
  await click('main .preview button[aria-label="Fit and center"]');
  await waitFor(
    `(()=>{const svg=document.querySelector(${JSON.stringify(svgSelector)}),v=svg.closest('[aria-label="Diagram canvas; scroll to pan"]'),a=svg.getBoundingClientRect(),b=v.getBoundingClientRect();return a.width<=v.clientWidth+1&&a.height<=v.clientHeight+1&&Math.abs(a.left+a.width/2-b.left-v.clientWidth/2)<2&&Math.abs(a.top+a.height/2-b.top-v.clientHeight/2)<2})()`,
  );
  assert.equal(
    await evaluate(
      "document.querySelectorAll('main .preview button[aria-label=\"Reset zoom\"]').length",
    ),
    0,
  );
  await waitFor(
    "!document.querySelector('main .preview [role=tooltip]:popover-open')",
  );
  await checkWheelZoom(svgSelector);
  await click('main .preview button[aria-label="Fit and center"]');
  await preset("Flowchart", "flowchart");
  const branches = await evaluate(`(()=>{
    const edges=[...document.querySelectorAll('[data-edge-from="B"]')];
    const badges=[...document.querySelectorAll('[data-edge-label]')];
    const center=element=>{const box=element.getBoundingClientRect();return box.x+box.width/2;};
    const yes=badges.find(el=>el.dataset.edgeLabel==="Yes");
    const no=badges.find(el=>el.dataset.edgeLabel==="No");
    return {count:edges.length,separated:Math.abs(edges[0].getPointAtLength(0).x-edges[1].getPointAtLength(0).x)>30,badgesSeparate:center(no)-center(yes)>45,curves:edges.every(edge=>edge.getAttribute('d').includes('C'))};
  })()`);
  assert.equal(branches.count, 2);
  assert.ok(branches.separated && branches.badgesSeparate && branches.curves);
  const returnArrow = await evaluate(`(()=>{
    const svg=document.querySelector(${JSON.stringify(svgSelector)});
    const edge=svg.querySelector('[data-edge-from="D"][data-edge-to="A"]');
    const source=svg.querySelector('[data-node-id="D"] rect');
    const target=svg.querySelector('[data-node-id="A"] rect');
    const start=edge.getPointAtLength(0);
    const length=edge.getTotalLength();
    const end=edge.getPointAtLength(length);
    const before=edge.getPointAtLength(length-1);
    const marker=svg.querySelector('marker[id$="-arrow"]');
    const inset=19-marker.refX.baseVal.value;
    const tip={x:end.x+(end.x-before.x)*inset,y:end.y+(end.y-before.y)*inset};
    const local=(p,rect)=>new DOMPoint(p.x,p.y).matrixTransform(rect.getCTM().inverse().multiply(edge.getCTM()));
    const a=local(start,source),b=local(tip,target);
    return {centered:Math.abs(a.y-source.height.baseVal.value/2)<.05&&Math.abs(b.y-target.height.baseVal.value/2)<.05,
      shaftGap:inset,tipGap:b.x-target.width.baseVal.value,filled:marker.querySelector('path').getAttribute('stroke')==='none'};
  })()`);
  assert.ok(returnArrow.centered && returnArrow.filled);
  assert.equal(returnArrow.shaftGap, 9.5);
  assert.ok(Math.abs(returnArrow.tipGap - 0.5) < 0.05);
  await preset("Activity diagram", "activity");
  const activityBranches = await evaluate(`(()=>{
    const svg=document.querySelector(${JSON.stringify(svgSelector)});
    const decision=svg.querySelector('[data-node-type="decision"]');
    const paths=[...svg.querySelectorAll('[data-edge-from]')].filter(path=>path.dataset.edgeFrom===decision.dataset.nodeId);
    return paths.length===2&&paths.every(path=>{
      const target=svg.querySelector('[data-node-id="'+path.dataset.edgeTo+'"] rect');
      const end=path.getTotalLength();
      const a=path.getPointAtLength(end),b=path.getPointAtLength(end-10);
      const local=new DOMPoint(a.x,a.y).matrixTransform(target.getCTM().inverse().multiply(path.getCTM()));
      return Math.abs(a.x-b.x)<.05&&Math.abs(local.x-target.width.baseVal.value/2)<.05;
    });
  })()`);
  assert.ok(
    activityBranches,
    "Activity branches approach the target vertically at its center",
  );
  await preset("Activity loops", "activity");
  assert.ok(
    await evaluate(`(()=>{
    const svg=document.querySelector(${JSON.stringify(svgSelector)});
    const paths=[...svg.querySelectorAll('[data-edge-from]')];
    return paths.filter(path=>path.getPointAtLength(0).y>path.getPointAtLength(path.getTotalLength()).y).length===2&&svg.querySelectorAll('[data-node-type="merge"]').length===2;
  })()`),
    "Both loop returns render",
  );
  await preset("Entity relationship", "er");
  for (const theme of ["light", "dark"]) {
    await evaluate(
      `document.documentElement.dataset.theme=${JSON.stringify(theme)}`,
    );
    for (const zoom of ["Fit and center", "Zoom in", "Zoom in"]) {
      await click('main .preview button[aria-label="' + zoom + '"]');
      const markerStyle = await evaluate(`(()=>{
        const svg=document.querySelector(${JSON.stringify(svgSelector)});
        const edge=svg.querySelector('[data-edge-from]');
        const stroke=getComputedStyle(edge);
        const symbols=[...svg.querySelectorAll('marker path, marker circle')].filter(element=>getComputedStyle(element).stroke!=='none');
        const fork=svg.querySelector('marker[id$="-zero-many"]');
        const circle=fork.querySelector('circle');
        return {count:symbols.length,width:stroke.strokeWidth,
          matching:symbols.every(element=>{const style=getComputedStyle(element);return style.strokeWidth===stroke.strokeWidth&&style.stroke==='context-stroke'&&style.strokeLinecap==='round'&&style.strokeLinejoin==='round'}),
          circleSize:circle.r.baseVal.value,circleClear:circle.cx.baseVal.value+circle.r.baseVal.value+Number.parseFloat(stroke.strokeWidth)<10,
          neutral:stroke.strokeOpacity==='1',
          prongs:fork.querySelector('path').getAttribute('d')==='M4 0H19M10 0L19 -6.5M10 0L19 6.5',
          attached:[...svg.querySelectorAll('[data-edge-from]')].every(path=>[true,false].every(start=>{
            const id=start?path.dataset.edgeFrom:path.dataset.edgeTo;
            const rect=svg.querySelector('[data-node-id="'+id+'"] rect');
            const point=path.getPointAtLength(start?0:path.getTotalLength());
            const local=new DOMPoint(point.x,point.y).matrixTransform(rect.getCTM().inverse().multiply(path.getCTM()));
            return Math.abs(Math.min(Math.abs(local.x),Math.abs(local.x-rect.width.baseVal.value),Math.abs(local.y),Math.abs(local.y-rect.height.baseVal.value))-1.25)<.05;
          }))};
      })()`);
      assert.ok(markerStyle.count >= 12);
      assert.equal(markerStyle.width, "1.5px");
      assert.ok(
        markerStyle.matching &&
          markerStyle.circleClear &&
          markerStyle.neutral &&
          markerStyle.prongs &&
          markerStyle.attached,
      );
      assert.equal(markerStyle.circleSize, 3.5);
    }
  }
  await click('main .preview button[aria-label="Fit and center"]');
  await preset("Flowchart", "flowchart");
  for (const theme of ["light", "dark"]) {
    for (const font of [
      "system-ui",
      "Arial",
      "Segoe UI",
      "Georgia",
      "Verdana",
      "var(--font-geist-sans), sans-serif",
      "var(--font-inter), sans-serif",
    ]) {
      await evaluate(
        `document.documentElement.dataset.theme=${JSON.stringify(theme)};document.documentElement.style.setProperty('--ss-font',${JSON.stringify(font)});document.fonts.ready`,
      );
      await pause(100);
      const centered = await evaluate(`(()=>{
        const canvas=document.createElement('canvas').getContext('2d');
        return [...document.querySelectorAll('[data-edge-label]')].map(group=>{
          const text=group.querySelector('text'),span=text.querySelector('tspan'),rect=group.querySelector('rect'),style=getComputedStyle(text);
          canvas.font=style.fontWeight+' '+style.fontSize+' '+style.fontFamily;
          const m=canvas.measureText(span.textContent);
          return Math.abs(Number(span.getAttribute('y'))+(m.actualBoundingBoxDescent-m.actualBoundingBoxAscent)/2-Number(rect.getAttribute('height'))/2);
        });
      })()`);
      assert.equal(centered.length, 2);
      assert.ok(
        centered.every((delta) => delta < 0.6),
        theme + " " + font,
      );
    }
  }
  await preset("Use case", "usecase");
  const dependencyClearance = await evaluate(`(()=>{
    const svg=document.querySelector(${JSON.stringify(svgSelector)});
    const path=svg.querySelector('[data-edge-from="Order"][data-edge-to="Login"]');
    const text=svg.querySelector('[data-edge-label="<<include>>"] text');
    const length=path.getTotalLength(),a=path.getPointAtLength(0),b=path.getPointAtLength(length);
    const box=text.getBBox(),matrix=path.getCTM().inverse().multiply(text.getCTM());
    const projections=[box.x,box.x+box.width].flatMap(x=>[box.y,box.y+box.height].map(y=>{
      const p=new DOMPoint(x,y).matrixTransform(matrix);
      return ((p.x-a.x)*(b.x-a.x)+(p.y-a.y)*(b.y-a.y))/length;
    }));
    return {before:Math.min(...projections),after:length-Math.max(...projections)};
  })()`);
  assert.ok(
    dependencyClearance.before >= 16 && dependencyClearance.after >= 26,
    JSON.stringify(dependencyClearance),
  );
  // No marker may add a solid extension over the default dashed shaft.
  // That extension previously fused adjacent dashes at the endpoint.
  assert.ok(
    await evaluate(`(()=>{
    const svg=document.querySelector(${JSON.stringify(svgSelector)});
    const marker=svg.querySelector('marker[id$="-open"]');
    const edge=[...svg.querySelectorAll('[data-edge-from]')].find(e=>e.getAttribute('marker-end')?.endsWith('-open)'));
    const style=getComputedStyle(edge);
    return marker.querySelectorAll('path').length===1&&style.strokeWidth==='1.5px'&&style.strokeDasharray==='5px, 4px';
  })()`),
  );
  const centers = await evaluate(
    `[...document.querySelectorAll('[data-node-type=usecase]')].map(group=>{const shape=group.querySelector('ellipse'),text=group.querySelector('tspan');return Number(shape.getAttribute('cx'))-Number(text.getAttribute('x'))})`,
  );
  assert.equal(centers.length, 4);
  assert.ok(centers.every((delta) => Math.abs(delta) < 0.01));
  assert.ok(
    await evaluate(`(()=>{
    const svg=document.querySelector(${JSON.stringify(svgSelector)});
    return !svg.querySelector('mask[id$="-heading-clearance"]')&&[...svg.querySelectorAll('[data-edge-from]')].every(edge=>!edge.closest('[mask]'));
  })()`),
  );
  assert.ok(
    await evaluate(`(()=>{
    const svg=document.querySelector(${JSON.stringify(svgSelector)});
    const customer=svg.querySelector('[data-node-id="Customer"]').getBoundingClientRect();
    const service=svg.querySelector('[data-node-id="Service"]').getBoundingClientRect();
    const boundary=svg.querySelector('[data-group-id] rect').getBoundingClientRect();
    const edges=[...svg.querySelectorAll('[data-edge-from]')];
    const dependency=edges.find(edge=>edge.hasAttribute('marker-end'));
    return customer.right<boundary.left&&service.left>boundary.right&&edges.every(edge=>/^M[^L]+L[^LQC]+$/.test(edge.getAttribute('d')))&&dependency.getAttribute('marker-end').endsWith('-open)')&&getComputedStyle(dependency).strokeDasharray!=='none';
  })()`),
  );
  const associations = await evaluate(`(()=>{
    const svg=document.querySelector(${JSON.stringify(svgSelector)});
    return [...svg.querySelectorAll('[data-edge-from]')].filter(edge=>{
      return svg.querySelector('[data-node-id="'+edge.dataset.edgeFrom+'"][data-node-type=actor]') ||
        svg.querySelector('[data-node-id="'+edge.dataset.edgeTo+'"][data-node-type=actor]');
    }).map(edge=>{
      const actor=svg.querySelector('[data-node-id="'+edge.dataset.edgeFrom+'"][data-node-type=actor]') ||
        svg.querySelector('[data-node-id="'+edge.dataset.edgeTo+'"][data-node-type=actor]');
      const first=actor.dataset.nodeId===edge.dataset.edgeFrom;
      const point=edge.getPointAtLength(first?0:edge.getTotalLength());
      const local=new DOMPoint(point.x,point.y).matrixTransform(actor.getCTM().inverse().multiply(edge.getCTM()));
      return {plain:!edge.hasAttribute('marker-start')&&!edge.hasAttribute('marker-end')&&getComputedStyle(edge).strokeDasharray==='none',
        straight:/^M[^L]+L[^LQC]+$/.test(edge.getAttribute('d')),
        torso:Math.abs(local.x-Number(actor.querySelector('circle').getAttribute('cx')))<.01&&Math.abs(local.y-32)<.01};
    });
  })()`);
  assert.equal(associations.length, 5);
  assert.ok(
    associations.every((edge) => edge.plain && edge.straight && edge.torso),
  );
  assert.ok(
    await evaluate(`(()=>{
    const svg=document.querySelector(${JSON.stringify(svgSelector)});
    const actor=svg.querySelector('[data-node-id="Service"] circle');
    const customer=svg.querySelector('[data-node-id="Customer"] circle');
    const line=svg.querySelector('[data-edge-from]');
    const a=getComputedStyle(actor), b=getComputedStyle(line);
    const custom=getComputedStyle(customer);
    return a.strokeWidth===b.strokeWidth&&a.stroke===b.stroke&&custom.strokeWidth===b.strokeWidth&&custom.stroke==='rgb(82, 125, 173)';
  })()`),
  );
  const ports = await evaluate(`(()=>{
    const svg=document.querySelector(${JSON.stringify(svgSelector)});
    return [...svg.querySelectorAll('[data-edge-to][marker-end]')].map(edge=>{
      const shape=svg.querySelector('[data-node-id="'+edge.dataset.edgeTo+'"] ellipse');
      if(!shape)return null;
      const end=edge.getPointAtLength(edge.getTotalLength());
      const transform=shape.getCTM().inverse().multiply(edge.getCTM());
      const tip=new DOMPoint(end.x,end.y).matrixTransform(transform);
      const radius=p=>((p.x-shape.cx.baseVal.value)/shape.rx.baseVal.value)**2+((p.y-shape.cy.baseVal.value)/shape.ry.baseVal.value)**2;
      return {outline:radius(tip)>1 && radius(tip)<1.25};
    }).filter(Boolean);
  })()`);
  assert.ok(ports.length === 1 && ports.every((port) => port.outline));
  for (const width of [390, 768, 1440]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await pause(100);
    assert.ok(
      await evaluate(
        "document.documentElement.scrollWidth<=document.documentElement.clientWidth+1",
      ),
    );
  }
  const inlineState = () =>
    evaluate(
      `(()=>{const svg=document.querySelector(${JSON.stringify(svgSelector)}),v=svg.closest('[aria-label="Diagram canvas; scroll to pan"]'),a=svg.getBoundingClientRect(),b=v.getBoundingClientRect();return {scale:a.width/svg.viewBox.baseVal.width,x:a.left+a.width/2-b.left-v.clientWidth/2,y:a.top+a.height/2-b.top-v.clientHeight/2}})()`,
    );
  await click('main .preview button[aria-label="Zoom in"]');
  await evaluate(
    `(()=>{const v=document.querySelector(${JSON.stringify(svgSelector)}).closest('[aria-label="Diagram canvas; scroll to pan"]');v.dispatchEvent(new WheelEvent('wheel',{bubbles:true,cancelable:true,deltaX:75,deltaY:55}))})()`,
  );
  await pause(150);
  const priorInline = await inlineState();
  const inlinePng = await downloadImage("main .preview", "Use case.png");
  await click('main .preview button[aria-label="Expand diagram"]');
  await waitFor(
    "!!document.querySelector('dialog[open] svg[data-diagram-kind]')",
  );
  const expandedState = () =>
    evaluate(
      `(()=>{const d=document.querySelector('dialog[open]'),svg=d.querySelector('svg[data-diagram-kind]'),v=svg.closest('[aria-label="Diagram canvas; scroll to pan"]'),a=svg.getBoundingClientRect(),b=v.getBoundingClientRect(),r=d.getBoundingClientRect(),header=d.querySelector('header').getBoundingClientRect(),toolbar=v.previousElementSibling.getBoundingClientRect(),close=d.querySelector('button[aria-label="Close dialog"]').getBoundingClientRect(),buttons=[...v.previousElementSibling.querySelectorAll('button')],copy=buttons.findIndex(button=>button.getAttribute('aria-label')?.startsWith('Copy as image')||button.getAttribute('aria-label')==='Image copied'),save=buttons.findIndex(button=>button.getAttribute('aria-label')?.startsWith('Save image'));return {full:Math.abs(r.width-innerWidth)<2&&Math.abs(r.height-innerHeight)<2,canvasHeight:b.height,remaining:Math.abs(b.bottom-r.bottom)<2&&Math.abs(b.top-toolbar.bottom)<2&&Math.abs(toolbar.top-r.top)<2&&header.width<=1&&header.height<=1,headerless:header.width<=1&&header.height<=1,accessibleName:document.getElementById(d.getAttribute('aria-labelledby'))?.textContent===svg.getAttribute('aria-label'),closeRight:Math.abs(toolbar.right-close.right-12)<2,exportAdjacent:save===copy+1&&copy>=0,scale:a.width/svg.viewBox.baseVal.width,x:a.left+a.width/2-b.left-v.clientWidth/2,y:a.top+a.height/2-b.top-v.clientHeight/2,fits:a.width<=v.clientWidth+1&&a.height<=v.clientHeight+1,toolbar:toolbar.toJSON(),scrollWidth:v.scrollWidth,scrollHeight:v.scrollHeight,clientWidth:v.clientWidth,clientHeight:v.clientHeight,outline:getComputedStyle(v).outlineStyle}})()`,
    );
  await waitFor(
    `(()=>{const d=document.querySelector('dialog[open]'),v=d.querySelector('[aria-label="Diagram canvas; scroll to pan"]');return v.clientHeight>innerHeight*.7&&v.scrollWidth===v.clientWidth&&v.scrollHeight===v.clientHeight})()`,
  );
  await pause(200);
  let full = await expandedState();
  // Consumers may bundle Dialog's generic size rule after Diagram's stylesheet.
  await evaluate(`(() => {
    const dialog = document.querySelector('dialog[open][data-size="full"]');
    const rule = Array.from(document.styleSheets).flatMap(sheet => {
      try { return Array.from(sheet.cssRules); } catch { return []; }
    }).find(rule => rule.selectorText && dialog.matches(rule.selectorText)
      && rule.style?.width === 'calc(100% - 32px)'
      && rule.style?.height === 'calc(100% - 32px)');
    if (!rule) throw new Error('Missing generic full-size Dialog rule');
    const style = document.createElement('style');
    style.id = 'dialog-order-regression';
    style.textContent = rule.cssText;
    document.head.append(style);
  })()`);
  await pause(100);
  assert.ok(
    (await expandedState()).full,
    "Fullscreen must fill the viewport even when generic Dialog CSS loads last",
  );
  await evaluate("document.getElementById('dialog-order-regression').remove()");
  assert.ok(
    full.full &&
      full.remaining &&
      full.headerless &&
      full.accessibleName &&
      full.closeRight &&
      full.exportAdjacent &&
      full.fits &&
      Math.abs(full.x) < 2 &&
      Math.abs(full.y) < 2,
    JSON.stringify(full),
  );
  const centerPoint = await evaluate(
    `(()=>{const r=document.querySelector('dialog[open] [aria-label="Diagram canvas; scroll to pan"]').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`,
  );
  await send("Input.dispatchMouseEvent", {
    type: "mouseMoved",
    ...centerPoint,
  });
  await pause(100);
  assert.ok(
    await evaluate(
      "!document.querySelector('dialog[open] [data-ss-scrollbar-thumb]')",
    ),
    "Camera viewport must not create overlay scrollbar thumbs",
  );
  const dragCanvas = async (dx, dy) => {
    const point = await evaluate(
      `(()=>{const r=document.querySelector('dialog[open] [aria-label="Diagram canvas; scroll to pan"]').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`,
    );
    for (const [type, x, y, buttons] of [
      ["mousePressed", point.x, point.y, 1],
      ["mouseMoved", point.x + dx, point.y + dy, 1],
      ["mouseReleased", point.x + dx, point.y + dy, 0],
    ])
      await send("Input.dispatchMouseEvent", {
        type,
        x,
        y,
        button: "left",
        buttons,
        clickCount: 1,
      });
    await pause(60);
  };
  await dragCanvas(95, 85);
  let moved = await expandedState();
  assert.ok(
    moved.x > full.x + 90 && moved.y > full.y + 80,
    JSON.stringify({ full, moved }),
  );
  assert.deepEqual(
    moved.toolbar,
    full.toolbar,
    "Toolbar does not move with the canvas",
  );
  await dragCanvas(-180, -160);
  moved = await expandedState();
  assert.ok(moved.x < 0 && moved.y < 0, JSON.stringify(moved));
  for (const [key, code] of [
    ["ArrowRight", 39],
    ["ArrowDown", 40],
    ["Shift", 16],
    [" ", 32],
  ]) {
    await send("Input.dispatchKeyEvent", {
      type: "keyDown",
      key,
      code: key === " " ? "Space" : key,
      windowsVirtualKeyCode: code,
    });
    await send("Input.dispatchKeyEvent", {
      type: "keyUp",
      key,
      code: key === " " ? "Space" : key,
      windowsVirtualKeyCode: code,
    });
  }
  const keyed = await expandedState();
  assert.ok(
    keyed.x < moved.x - 35 &&
      keyed.y < moved.y - 35 &&
      keyed.outline === "none",
    JSON.stringify({ moved, keyed }),
  );
  await send("Emulation.setEmulatedMedia", {
    features: [{ name: "forced-colors", value: "active" }],
  });
  await pause(150);
  assert.equal(
    (await expandedState()).outline,
    "solid",
    "Canvas keeps a system focus indicator in forced-colors mode",
  );
  await send("Emulation.setEmulatedMedia", { features: [] });
  await pause(150);
  // Repeated long-distance wheel movement must translate the SVG, not grow a
  // scroll workspace or change its zoom. Reverse through the opposite edges.
  const fixedDimensions = (state) => [
    state.clientWidth,
    state.clientHeight,
    state.scrollWidth,
    state.scrollHeight,
    state.scale,
  ];
  const baseline = await expandedState();
  for (const direction of [1, -1, -1, 1]) {
    const before = await expandedState();
    for (let i = 0; i < 8; i++) {
      await send("Input.dispatchMouseEvent", {
        type: "mouseWheel",
        ...centerPoint,
        deltaX: direction * 800,
        deltaY: direction * 650,
      });
    }
    await pause(150);
    const after = await expandedState();
    assert.ok(
      Math.abs(after.x - before.x + direction * 6400) < 2 &&
        Math.abs(after.y - before.y + direction * 5200) < 2,
      JSON.stringify({ before, after }),
    );
    assert.deepEqual(
      fixedDimensions(after),
      fixedDimensions(baseline),
      "Panning must not enlarge the viewport or change zoom",
    );
    assert.deepEqual(after.toolbar, baseline.toolbar);
  }
  assert.ok(
    await evaluate(
      "(()=>{const v=document.querySelector('dialog[open] [aria-label=\"Diagram canvas; scroll to pan\"]');v.scrollLeft=99999;v.scrollTop=99999;return v.scrollLeft===0&&v.scrollTop===0})()",
    ),
    "Camera viewport cannot be programmatically scrolled",
  );
  await click('dialog[open] button[aria-label="Fit and center"]');
  await pause(150);
  full = await expandedState();
  assert.ok(
    full.fits && Math.abs(full.x) < 2 && Math.abs(full.y) < 2,
    JSON.stringify(full),
  );
  await checkWheelZoom("dialog[open] svg[data-diagram-kind]");
  // Read back a real PNG from the clipboard. The rasterization must include the
  // entire natural SVG, independently of the current zoom and scroll.
  await send("Browser.grantPermissions", {
    origin: new URL(docsUrl).origin,
    permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"],
  });
  await evaluate(
    `window.diagramExport="";const original=URL.createObjectURL;URL.createObjectURL=function(blob){if(blob.type.startsWith("image/svg+xml"))blob.text().then(value=>window.diagramExport=value);return original.call(URL,blob)}`,
  );
  await click('dialog[open] button[aria-label="Copy as image"]');
  await waitFor(
    "!!document.querySelector('dialog[open] button[aria-label=\"Image copied\"]')",
    "PNG clipboard write",
  );
  assert.ok(
    await evaluate("window.diagramExport.includes('Order Management')"),
  );
  assert.ok(await evaluate("window.diagramExport.includes('viewBox')"));
  const copiedImage = await evaluate(`(async()=>{
    const items=await navigator.clipboard.read();
    const item=items.find(item=>item.types.includes('image/png'));
    if(!item)return null;
    const image=await createImageBitmap(await item.getType('image/png'));
    const svg=document.querySelector('dialog[open] svg[data-diagram-kind]');
    const box=svg.viewBox.baseVal;
    const scale=Math.min(2,4096/Math.max(box.width,box.height));
    const canvas=document.createElement('canvas');
    canvas.width=image.width;canvas.height=image.height;
    const context=canvas.getContext('2d');context.drawImage(image,0,0);
    const pixels=context.getImageData(0,0,canvas.width,canvas.height).data;
    const colors=new Set();
    for(let i=0;i<pixels.length;i+=16)colors.add(pixels.slice(i,i+4).join(','));
    return {width:image.width,height:image.height,expectedWidth:Math.round(box.width*scale),expectedHeight:Math.round(box.height*scale),colors:colors.size,backgroundAlpha:pixels[3]};
  })()`);
  assert.ok(
    copiedImage &&
      copiedImage.width === copiedImage.expectedWidth &&
      copiedImage.height === copiedImage.expectedHeight &&
      copiedImage.colors > 10 &&
      copiedImage.backgroundAlpha === 255,
    JSON.stringify(copiedImage),
  );
  assert.ok(
    await evaluate(`(()=>{
    const svg=new DOMParser().parseFromString(window.diagramExport,'image/svg+xml');
    const line=svg.querySelector('[data-edge-from]');
    const symbols=[...svg.querySelectorAll('marker path, marker circle')].filter(element=>element.style.stroke!=='none');
    return symbols.length>=12&&symbols.every(element=>element.style.strokeWidth===line.style.strokeWidth&&element.style.stroke==='context-stroke');
  })()`),
  );
  const expandedPng = await downloadImage("dialog[open]", "Use case.png");
  assert.deepEqual(
    expandedPng,
    inlinePng,
    "Camera and view mode must not change PNG bytes",
  );
  await click('dialog[open] button[aria-label="Close dialog"]');
  await waitFor("!document.querySelector('dialog[open]')");
  await pause(200);
  assert.deepEqual(
    await inlineState(),
    priorInline,
    "Expanded navigation must preserve the inline view",
  );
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
  if (
    await evaluate(
      "document.querySelector('[data-workspace]').dataset.mode==='source'",
    )
  ) {
    await evaluate(
      "document.querySelector('button[aria-label=\"Preview only\"]').click()",
    );
    await waitFor(
      "document.querySelector('[data-workspace]').dataset.mode==='preview'",
    );
  }
  await waitFor(
    "document.querySelector('main .preview button[aria-label=\"Expand diagram\"]').getBoundingClientRect().width>0",
  );
  await click('main .preview button[aria-label="Expand diagram"]');
  await waitFor(
    "!!document.querySelector('dialog[open] svg[data-diagram-kind]')",
  );
  await pause(300);
  const mobile = await expandedState();
  assert.ok(
    mobile.full &&
      mobile.remaining &&
      mobile.headerless &&
      mobile.accessibleName &&
      mobile.closeRight &&
      mobile.exportAdjacent &&
      mobile.fits &&
      Math.abs(mobile.x) < 2 &&
      Math.abs(mobile.y) < 2,
    JSON.stringify(mobile),
  );
  const point = await evaluate(
    `(()=>{const r=document.querySelector('dialog[open] [aria-label="Diagram canvas; scroll to pan"]').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`,
  );
  await send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [point],
  });
  await send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [{ x: point.x + 70, y: point.y + 90 }],
  });
  await send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await pause(100);
  const touched = await expandedState();
  assert.ok(
    touched.x > mobile.x + 60 && touched.y > mobile.y + 80,
    JSON.stringify({ mobile, touched }),
  );
  await click('dialog[open] button[aria-label="Fit and center"]');
  await pause(100);
  const reset = await expandedState();
  assert.ok(
    reset.fits && Math.abs(reset.x) < 2 && Math.abs(reset.y) < 2,
    JSON.stringify(reset),
  );
  await checkPinchZoom(
    { send, evaluate, waitFor },
    "dialog[open] svg[data-diagram-kind]",
  );
  // A focused toolbar tooltip dismisses first; test Escape from the canvas.
  await evaluate(
    "document.querySelector('dialog[open] [aria-label=\"Diagram canvas; scroll to pan\"]').focus({preventScroll:true})",
  );
  await escape();
  await waitFor("!document.querySelector('dialog[open]')");
  await click('main .preview button[aria-label="Fit and center"]');
  await pause(120);
  await checkPinchZoom({ send, evaluate, waitFor }, svgSelector);
  await send("Emulation.setTouchEmulationEnabled", { enabled: false });
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await waitFor(
    "!!document.querySelector('button[aria-label=\"Split view\"]')",
  );
  await click('button[aria-label="Split view"]');
  await preset("Data flow (Level 1)", "dfd");
  await waitFor(
    "!!document.querySelector('main .preview [data-node-id=Receive]')",
  );
  for (const theme of ["light", "dark"]) {
    await evaluate(
      "document.documentElement.dataset.theme=" + JSON.stringify(theme),
    );
    const info = await evaluate(
      `(()=>{const svg=document.querySelector('main .preview svg[data-diagram-kind=dfd]');const p=svg.querySelector('[data-node-id=Receive] rect');return {fill:getComputedStyle(p).fill,stroke:getComputedStyle(p).stroke,flows:svg.querySelectorAll('[data-edge-label][data-label-style=plain]').length,stores:svg.querySelectorAll('[data-node-type=dfd-store]').length}})()`,
    );
    assert.equal(info.fill, "rgb(220, 232, 248)");
    assert.equal(info.stroke, "rgb(129, 149, 177)");
    assert.equal(info.flows, 8);
    assert.equal(info.stores, 1);
  }
  const dfdGeometry = await evaluate(`(()=>{
    const svg=document.querySelector('main .preview svg[data-diagram-kind=dfd]');
    const node=id=>svg.querySelector('[data-node-id="'+id+'"]').getBoundingClientRect();
    const a=node('Customer'),p1=node('Receive'),p2=node('Fulfill'),b=node('Warehouse'),store=node('D1');
    const main=[...svg.querySelectorAll('[data-edge-from]')].filter(e=>e.dataset.edgeFrom!=='D1'&&e.dataset.edgeTo!=='D1');
    const pair=main.filter(e=>[e.dataset.edgeFrom,e.dataset.edgeTo].includes('Customer')).map(e=>e.getPointAtLength(0).y);
    return {aligned:Math.abs((p1.top+p1.height/2)-(p2.top+p2.height/2))<1,ordered:a.right<p1.left&&p1.right<p2.left&&p2.right<b.left,below:store.top>Math.max(p1.bottom,p2.bottom),straight:main.every(e=>/^M[^LQC]+L[^LQC]+$/.test(e.getAttribute('d'))&&Math.abs(e.getPointAtLength(0).y-e.getPointAtLength(e.getTotalLength()).y)<.01),parallel:pair.length===2&&Math.abs(pair[0]-pair[1])>=23.99,square:[...svg.querySelectorAll('[data-edge-from]')].every(e=>!/[QC]/.test(e.getAttribute('d')))};
  })()`);
  assert.ok(
    Object.values(dfdGeometry).every(Boolean),
    JSON.stringify(dfdGeometry),
  );
  const storageGeometry = await evaluate(`(()=>{
    const svg=document.querySelector('main .preview svg[data-diagram-kind=dfd]');
    const process=svg.querySelector('[data-node-id=Fulfill]').getBBox();
    const store=svg.querySelector('[data-node-id=D1]').getBBox();
    const pair=[...svg.querySelectorAll('[data-edge-from]')].filter(e=>[e.dataset.edgeFrom,e.dataset.edgeTo].includes('D1')&&[e.dataset.edgeFrom,e.dataset.edgeTo].includes('Fulfill'));
    const labels=[...svg.querySelectorAll('[data-edge-label]')];
    return {compact:store.width<=process.width*1.3,vertical:pair.length===2&&pair.every(e=>/^M[^LQC]+L[^LQC]+$/.test(e.getAttribute('d'))&&Math.abs(e.getPointAtLength(0).x-e.getPointAtLength(e.getTotalLength()).x)<.01),parallel:pair.length===2&&Math.abs(pair[0].getPointAtLength(0).x-pair[1].getPointAtLength(0).x)>=23.99,horizontalLabels:labels.every(e=>Math.abs(e.transform.baseVal.consolidate().matrix.b)<.001&&Math.abs(e.transform.baseVal.consolidate().matrix.c)<.001)};
  })()`);
  assert.ok(
    Object.values(storageGeometry).every(Boolean),
    JSON.stringify(storageGeometry),
  );
  await downloadImage("main .preview", "Order management.png");
  await evaluate("document.documentElement.dataset.theme='light'");
  const taskBoardSource = `usecase
direction LR
actor Member
actor Sync as "Board Sync Service" <<system>>
systemBoundary "Task Board"
  Create("Create task")
  Move("Move task across columns")
  Filter("Filter or search tasks")
  Persist("Persist board state")
end
Member --- Create
Member --- Move
Member --- Filter
Create ..> Persist : <<include>>
Move ..> Persist : <<include>>
Persist --- Sync`;
  const stateSource = `stateDiagram-v2
[*] --> Draft
Draft --> Review : Submit
Review --> Draft : Revise
Review --> Approved : Accept
Approved --> [*]`;
  const releaseSource = `usecase
direction LR
actor Developer
actor ReleaseManager
actor GitRegistry as "Git & Artifact Registry" <<system>>
actor TelemetrySink as "Metrics & Alerts" <<system>>
systemBoundary "Release & Rollback Controller"
    TriggerDeploy("Trigger deployment")
    PromoteRelease("Promote release to production")
    RunChecks("Run pre-flight & health checks")
    StreamStatus("Publish rollout telemetry")
    RollbackRelease("Execute automated rollback")
    ApproveOverride("Approve manual canary override")
end
Developer --- TriggerDeploy
ReleaseManager --- PromoteRelease
ReleaseManager --- ApproveOverride
GitRegistry --- TriggerDeploy
GitRegistry --- PromoteRelease
TelemetrySink --- StreamStatus
TriggerDeploy ..> RunChecks : <<include>>
PromoteRelease ..> RunChecks : <<include>>
RunChecks ..> StreamStatus : <<include>>
PromoteRelease ..> RollbackRelease : <<extend>>
RollbackRelease ..> ApproveOverride : <<extend>>`;
  for (const [source, kind, count] of [
    [taskBoardSource, "usecase", 2],
    [stateSource, "state", 3],
    [releaseSource, "usecase", 5],
  ]) {
    await setCodeEditorValue(
      { send, evaluate, waitFor },
      "Diagram source",
      source,
    );
    await waitFor(
      `document.querySelector(${JSON.stringify(svgSelector)})?.dataset.diagramKind===${JSON.stringify(kind)}&&document.querySelectorAll('main .preview [data-edge-label]').length===${count}`,
    );
    const problems = await evaluate(`(()=>{
      const svg=document.querySelector(${JSON.stringify(svgSelector)});
      const nodes=[...svg.querySelectorAll('[data-node-id]')].filter(node=>node.dataset.nodeType!=='actor');
      const badges=[...svg.querySelectorAll('[data-edge-label]')];
      const edges=[...svg.querySelectorAll('[data-edge-from]')];
      ${orientedBounds}
      const bad=[];
      for(const [i,badge] of badges.entries()){
        const box=badge.getBBox();
        if(badge.querySelector('rect'))bad.push('unexpected label background');
        if(badges.slice(i+1).some(other=>overlaps(rect(badge),rect(other))))bad.push('overlapping labels');
        if(nodes.some(node=>overlaps(rect(badge),rect(node))))bad.push('label overlaps node');
        for(const edge of edges){
          const matrix=badge.getCTM().inverse().multiply(edge.getCTM()),length=edge.getTotalLength();
          for(let i=0;i<=length;i+=.75){
            const p=edge.getPointAtLength(i).matrixTransform(matrix);
            if(p.x>box.x+.5&&p.x<box.x+box.width-.5&&p.y>box.y+.5&&p.y<box.y+box.height-.5){bad.push('label crosses '+edge.dataset.edgeFrom+' to '+edge.dataset.edgeTo);break;}
          }
        }
      }
      for(const edge of edges){
        const matrix=edge.getScreenCTM(),length=edge.getTotalLength();
        for(const node of nodes){
          if([edge.dataset.edgeFrom,edge.dataset.edgeTo].includes(node.dataset.nodeId))continue;
          const shape=node.querySelector('rect,path,ellipse,circle');
          if(!shape)continue;
          const transform=shape.getCTM().inverse().multiply(edge.getCTM());
          for(let i=0;i<length;i+=1){
            if(shape.isPointInFill(edge.getPointAtLength(i).matrixTransform(transform))){
              bad.push(edge.dataset.edgeFrom+' to '+edge.dataset.edgeTo+' crosses '+node.dataset.nodeId);break;
            }
          }
        }
      }
      if(edges.length===11 && svg.dataset.diagramKind==="usecase"){
        const paths=edges.map(edge=>[edge.getPointAtLength(0),edge.getPointAtLength(edge.getTotalLength())]);
        const side=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
        let crossings=0;
        for(const [i,[a,b]] of paths.entries())for(const [c,d] of paths.slice(0,i)){
          if(side(a,b,c)*side(a,b,d)<-1e-6&&side(c,d,a)*side(c,d,b)<-1e-6)crossings++;
        }
        if(crossings>1)bad.push('release controller crossing count: '+crossings);
      }
      return bad;
    })()`);
    assert.deepEqual(problems, [], kind + " screenshot regression");
  }
  const nestedSource =
    'usecase\nactor Customer\nactor Gateway <<system>>\nsystemBoundary "Payment"\n  systemBoundary "Authorization"\n    A("Authorize")\n    B("Validate")\n  end\n  systemBoundary "Settlement"\n    C("Settle")\n    D("Retry")\n  end\nend\nCustomer --- A\nGateway --- C\nA ..> B : <<include>>\nB ..> C : <<include>>\nD ..> C : <<extend>>';
  await setCodeEditorValue(
    { send, evaluate, waitFor },
    "Diagram source",
    nestedSource,
  );
  await waitFor(
    "document.querySelectorAll('main .preview [data-group-id]').length===3",
  );
  assert.ok(
    await evaluate(`(()=>{
    const svg=document.querySelector(${JSON.stringify(svgSelector)});
    const titles=[...svg.querySelectorAll('[data-group-id]')];
    const edges=[...svg.querySelectorAll('[data-edge-from]')];
    const clear=element=>{
      const r=element.getBoundingClientRect();
      return edges.every(edge=>{
        const length=edge.getTotalLength(),matrix=edge.getScreenCTM();
        for(let i=0;i<=length;i+=1){
          const p=edge.getPointAtLength(i).matrixTransform(matrix);
          if(p.x>r.left&&p.x<r.right&&p.y>r.top&&p.y<r.bottom)return false;
        }
        return true;
      });
    };
    const dependencies=edges.filter(edge=>edge.hasAttribute('marker-end'));
    const labels=[...svg.querySelectorAll('[data-edge-label]')];
    const adjacent=(label,edge)=>{
      const r=label.getBoundingClientRect(),matrix=edge.getScreenCTM();
      const a=edge.getPointAtLength(0).matrixTransform(matrix);
      const b=edge.getPointAtLength(edge.getTotalLength()).matrixTransform(matrix);
      const x=(r.left+r.right)/2,y=(r.top+r.bottom)/2;
      const distance=Math.abs((x-a.x)*(b.y-a.y)-(y-a.y)*(b.x-a.x))/Math.hypot(b.x-a.x,b.y-a.y);
      return distance>2&&!label.querySelector('rect')&&label.textContent.startsWith('«');
    };
    return titles.length===3&&edges.every(edge=>/^M[^L]+L[^LQC]+$/.test(edge.getAttribute('d'))&&!edge.closest('[mask]'))&&titles.every(group=>clear(group.querySelector('text')))&&labels.length===dependencies.length&&labels.every((label,i)=>adjacent(label,dependencies[i]));
  })()`),
  );
  const orderBookSource = `usecase
direction LR
actor Trader
actor MarketFeed <<system>>
actor RiskEngine <<system>>
actor ClearingOps
systemBoundary "Order Book & Matching Engine"
  Submit("Submit limit / market order")
  Cancel("Cancel or modify open order")
  Match("Match bids and asks (price-time)")
  Publish("Publish L1/L2 market data & fills")
  Risk("Enforce pre-trade risk & margin")
  Halt("Halt or resume trading symbol")
  Audit("Emit deterministic order audit log")
end
Trader --- Submit
Trader --- Cancel
MarketFeed --- Publish
RiskEngine --- Risk
RiskEngine --- Halt
ClearingOps --- Audit
Submit ..> Match : <<include>>
Submit ..> Risk : <<include>>
Cancel ..> Match : <<include>>
Match ..> Publish : <<include>>
Risk ..> Halt : <<extend>>
Publish ..> Audit : <<include>>`;
  await setCodeEditorValue(
    { send, evaluate, waitFor },
    "Diagram source",
    orderBookSource,
  );
  await waitFor(
    "document.querySelectorAll('main .preview [data-node-type=usecase]').length===7",
  );
  const spread = await evaluate(`(()=>{
    const svg=document.querySelector(${JSON.stringify(svgSelector)});
    const nodes=[...svg.querySelectorAll('[data-node-type=usecase]')];
    const boxes=nodes.map(node=>node.querySelector('ellipse').getBoundingClientRect());
    const edges=[...svg.querySelectorAll('[data-edge-from][marker-end]')];
    ${orientedBounds}
    const labels=[...svg.querySelectorAll('[data-edge-label]')].map(rect);
    const shapes=nodes.map(node=>rect(node.querySelector('ellipse')));
    const blocked=edges.some(edge=>{
      const length=edge.getTotalLength();
      const matrix=edge.getScreenCTM();
      for(const [index,box] of boxes.entries()){
        const id=nodes[index].dataset.nodeId;
        if(id===edge.dataset.edgeFrom||id===edge.dataset.edgeTo)continue;
        for(let i=0;i<=length;i+=1){
          const point=edge.getPointAtLength(i).matrixTransform(matrix);
          if(point.x>box.left+.5&&point.x<box.right-.5&&point.y>box.top+.5&&point.y<box.bottom-.5)return true;
        }
      }
      return false;
    });
    return {
      columns:new Set(boxes.map(box=>Math.round((box.left+box.right)/2))).size,
      rows:new Set(boxes.map(box=>Math.round((box.top+box.bottom)/2))).size,
      straight:edges.length===6&&edges.every(edge=>/^M[^L]+L[^LQC]+$/.test(edge.getAttribute('d'))&&!edge.closest('[mask]')),
      blocked,
      overlap:shapes.some((box,i)=>shapes.slice(i+1).some(other=>overlaps(box,other)))||labels.some((box,i)=>labels.slice(i+1).some(other=>overlaps(box,other))||shapes.some(other=>overlaps(box,other))),
    };
  })()`);
  assert.ok(
    spread.columns > 1 &&
      spread.rows > 1 &&
      spread.straight &&
      !spread.blocked &&
      !spread.overlap,
    JSON.stringify(spread),
  );
  console.log(
    "All " +
      families.length +
      " documentation presets, obstacle routing, painted-boundary attachment, consistent dashes, wheel zoom, Space-drag pan, and PNG clipboard verified.",
  );
});

const playground = fileURLToPath(
  new URL("../../../apps/playground/", import.meta.url),
);
const cli = fileURLToPath(
  new URL("../../cli/bin/softsurface-ui.mjs", import.meta.url),
);
const root = await mkdtemp(path.join(playground, ".ss-diagram-consumer-"));
let server;
try {
  await mkdir(path.join(root, "src"));
  await writeFile(
    path.join(root, "package.json"),
    JSON.stringify({
      name: "native-diagram-consumer",
      private: true,
      type: "module",
      dependencies: { react: "19.3.0", "react-dom": "19.3.0" },
    }),
  );
  await writeFile(
    path.join(root, "index.html"),
    '<html><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>',
  );
  await writeFile(
    path.join(root, "src", "site.css"),
    "body { margin: 0; padding: 16px; }",
  );
  await writeFile(
    path.join(root, "src", "main.tsx"),
    'import {createRoot} from "react-dom/client";\nimport {Diagram} from "./components/ui/components/diagram/Diagram";\nimport "./site.css";\ncreateRoot(document.getElementById("root")!).render(<Diagram source={"flowchart TD\\nA[Start]-->B{Valid?}\\nB-->|Yes|C[Save]"} />);',
  );
  for (const args of [["init"], ["add", "diagram"]]) {
    const output = execFileSync(process.execPath, [cli, ...args], {
      cwd: root,
      encoding: "utf8",
    });
    assert.doesNotMatch(output, /npm install/);
  }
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
  await withBrowser(async ({ send, evaluate, waitFor }) => {
    await send("Page.navigate", { url: "http://127.0.0.1:" + address.port });
    await waitFor(
      "!!document.querySelector('svg[data-diagram-kind=flowchart]')",
    );
    assert.equal(
      await evaluate("document.querySelectorAll('[data-node-id]').length"),
      3,
    );
    assert.equal(
      await evaluate(
        "document.querySelector('[data-edge-label=Yes]').dataset.tone",
      ),
      "success",
    );
  });
  console.log(
    "Standalone source-copy consumer built and rendered using only React and React DOM.",
  );
} finally {
  await server?.close();
  await rm(root, {
    recursive: true,
    force: true,
    maxRetries: 5,
    retryDelay: 300,
  });
}
