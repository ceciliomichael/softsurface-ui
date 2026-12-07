// Run against the documentation server. All samples are actual library components.
import assert from "node:assert/strict";
import { withBrowser, pause } from "./browser.mjs";

const url = process.env.DOCS_URL || "http://localhost:3100";
await withBrowser(async ({ send, evaluate, waitFor, click }) => {
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send("Page.navigate", { url: url + "/#theming" });
  await waitFor("!!document.querySelector('[data-radius-preview]')");
  const geometry = () =>
    evaluate(`(()=>{
    const root=document.querySelector('[data-radius-preview]');
    const measure=selector=>getComputedStyle(root.querySelector(selector)).borderTopLeftRadius;
    return {control:measure('button'),card:measure(':scope > div'),input:measure('input[aria-label="Sample project"]'),textarea:measure('textarea'),group:measure('[role=tablist]'),tab:measure('[role=tab]'),badge:measure('[data-radius-badge]'),checkbox:measure('input[type=checkbox] + span'),progress:measure('progress')};
  })()`);
  const defaultGeometry = await geometry();
  assert.deepEqual(defaultGeometry, {
    control: "8px",
    card: "14px",
    input: "8px",
    textarea: "8px",
    group: "10px",
    tab: "7px",
    badge: "6px",
    checkbox: "5px",
    progress: "99px",
  });
  // Shift-click must not expose a native black focus ring. Keyboard
  // navigation must still have a visible themed focus indicator.
  const shift = { key: "Shift", code: "ShiftLeft", windowsVirtualKeyCode: 16 };
  const focusStyle = () =>
    evaluate(`(()=>{
    const element=document.activeElement,style=getComputedStyle(element);
    return {outline:style.outlineStyle,visible:element.matches(':focus-visible'),shadow:style.boxShadow,color:style.outlineColor};
  })()`);
  async function shiftClick(selector) {
    const rect = await evaluate(`(()=>{
      const element=document.querySelector(${JSON.stringify(selector)});
      element.scrollIntoView({block:'center',behavior:'instant'});
      const r=element.getBoundingClientRect();
      return {x:r.x+r.width/2,y:r.y+r.height/2};
    })()`);
    await pause(80);
    await send("Input.dispatchKeyEvent", {
      type: "keyDown",
      ...shift,
      modifiers: 8,
    });
    for (const type of ["mousePressed", "mouseReleased"])
      await send("Input.dispatchMouseEvent", {
        type,
        ...rect,
        button: "left",
        clickCount: 1,
        modifiers: 8,
      });
    await send("Input.dispatchKeyEvent", { type: "keyUp", ...shift });
    return focusStyle();
  }
  const root = "[data-radius-preview]";
  for (const selector of [
    root + " button",
    root + " [role=tab]",
    root + " input[aria-label='Sample project']",
    root + " textarea",
  ]) {
    const style = await shiftClick(selector);
    assert.equal(
      style.outline,
      "none",
      selector + " shift-click " + JSON.stringify(style),
    );
  }
  await click(root + " button");
  await send("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "Tab",
    code: "Tab",
    windowsVirtualKeyCode: 9,
  });
  await send("Input.dispatchKeyEvent", {
    type: "keyUp",
    key: "Tab",
    code: "Tab",
    windowsVirtualKeyCode: 9,
  });
  await pause(200);
  const keyboard = await focusStyle();
  assert.ok(
    keyboard.visible && keyboard.outline === "none",
    JSON.stringify(keyboard),
  );
  // Compare actual surface paint, not only CSS outline. The former
  // focus-only inset shadow looked like a dark border even without outline.
  const compareFocus = async (selector) => {
    const style = () =>
      evaluate(
        `(()=>{const el=document.querySelector(${JSON.stringify(selector)}),s=getComputedStyle(el);return {shadow:s.boxShadow,outline:s.outlineStyle,border:s.border,bg:s.backgroundColor,visible:el.matches(':focus-visible')};})()`,
      );
    await evaluate(
      `document.activeElement?.blur();document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:"center",behavior:"instant"})`,
    );
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 2, y: 2 });
    await pause(200);
    const before = await style();
    await evaluate(
      `document.querySelector(${JSON.stringify(selector)}).focus({preventScroll:true})`,
    );
    await pause(200);
    const after = await style();
    assert.equal(after.visible, true, selector + " keyboard focus");
    assert.equal(after.outline, "none", selector + " outline");
    assert.equal(
      after.shadow,
      before.shadow,
      selector + " original elevation must remain",
    );
    assert.equal(
      after.border,
      before.border,
      selector + " original border must remain",
    );
    return { before, after };
  };
  for (const theme of ["light", "dark"]) {
    await evaluate(
      "document.documentElement.dataset.theme=" + JSON.stringify(theme),
    );
    await compareFocus(root + " button");
    await compareFocus(root + " button[aria-label='Sample environment']");
    await compareFocus(root + " [role=tab]");
    // A focusable Card must retain its real elevation and border as well.
    await evaluate(
      "document.querySelector('[data-radius-preview] > div').tabIndex=0",
    );
    await compareFocus(root + " > div");
    for (const selector of [
      root + " button",
      root + " [role=tab]",
      root + " button[aria-label='Sample environment']",
      root + " input[type=checkbox]",
      root + " textarea",
    ]) {
      await evaluate(
        `document.querySelector(${JSON.stringify(selector)}).focus()`,
      );
      await send("Input.dispatchKeyEvent", { type: "keyDown", ...shift });
      await send("Input.dispatchKeyEvent", { type: "keyUp", ...shift });
      const style = await focusStyle();
      assert.equal(style.outline, "none", theme + " keyboard " + selector);
    }
    await evaluate(
      "document.querySelector('[data-radius-preview] button').focus()",
    );
    await send("Input.dispatchKeyEvent", {
      type: "keyDown",
      key: " ",
      code: "Space",
      windowsVirtualKeyCode: 32,
    });
    await send("Input.dispatchKeyEvent", {
      type: "keyUp",
      key: " ",
      code: "Space",
      windowsVirtualKeyCode: 32,
    });
    assert.equal(
      (await focusStyle()).outline,
      "none",
      theme + " Space activation",
    );
  }
  await send("Emulation.setEmulatedMedia", {
    features: [{ name: "forced-colors", value: "active" }],
  });
  await evaluate(
    "document.querySelector('[data-radius-preview] button').focus()",
  );
  assert.equal(
    (await focusStyle()).outline,
    "solid",
    "High contrast keyboard indicator",
  );
  await send("Emulation.setEmulatedMedia", { features: [] });
  await evaluate("document.documentElement.dataset.theme='light'");
  const strokes = () =>
    evaluate(`(()=>{
    const root=document.querySelector('[data-radius-preview]');
    return ['input[type=checkbox] + span svg path','button[aria-label="Sample environment"] svg path'].map(selector=>getComputedStyle(root.querySelector(selector)).strokeWidth);
  })()`);
  assert.deepEqual(await strokes(), ["1.5px", "1.5px"]);
  await evaluate(
    "document.querySelector('[data-radius-preview]').style.setProperty('--ss-stroke-width','2px')",
  );
  assert.deepEqual(await strokes(), ["2px", "2px"]);
  await evaluate(
    "document.querySelector('[data-radius-preview]').style.removeProperty('--ss-stroke-width')",
  );
  const setRadius = async (value) => {
    await evaluate(`(()=>{
      const input=document.querySelector('input[aria-label="Corner radius"]');
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,${JSON.stringify(String(value))});
      input.dispatchEvent(new Event('input',{bubbles:true}));
    })()`);
    await waitFor(
      "document.querySelector('[data-radius-preview]').style.getPropertyValue('--ss-control-radius')===" +
        JSON.stringify(value + "px"),
    );
  };
  await setRadius(0);
  assert.ok(Object.values(await geometry()).every((value) => value === "0px"));
  await evaluate(
    "document.querySelector('[data-radius-preview] button[aria-label=\"Sample environment\"]').scrollIntoView({block:'center',behavior:'instant'})",
  );
  await pause(100);
  await click('[data-radius-preview] button[aria-label="Sample environment"]');
  await waitFor(
    "!!document.querySelector('[role=listbox][aria-label=\"Sample environment\"]')",
  );
  assert.equal(
    await evaluate(
      "getComputedStyle(document.querySelector('[role=listbox][aria-label=\"Sample environment\"]')).borderTopLeftRadius",
    ),
    "0px",
  );
  assert.equal(
    await evaluate(
      "getComputedStyle(document.querySelector('[role=listbox][aria-label=\"Sample environment\"] [role=option]')).borderTopLeftRadius",
    ),
    "0px",
  );
  await click('[role=listbox][aria-label="Sample environment"] [role=option]');
  await setRadius(16);
  assert.deepEqual(await geometry(), {
    control: "16px",
    card: "28px",
    input: "16px",
    textarea: "16px",
    group: "20px",
    tab: "14px",
    badge: "12px",
    checkbox: "10px",
    progress: "99px",
  });
  assert.equal(
    await evaluate(
      "getComputedStyle(document.documentElement).getPropertyValue('--ss-control-radius').trim()",
    ),
    "8px",
  );
  await evaluate("document.documentElement.dataset.theme='dark'");
  assert.equal((await geometry()).control, "16px");
  await evaluate("location.hash='textarea'");
  await waitFor("!!document.querySelector('#textarea-numbered')");
  const alignment = () =>
    evaluate(`(()=>{
    const field=document.querySelector('#textarea-numbered');
    const gutter=field.parentElement.querySelector('[data-line-number-gutter]');
    const labels=gutter.firstElementChild;
    const s=getComputedStyle(field),n=getComputedStyle(labels);
    return {lines:labels.textContent, aligned:Math.abs(labels.getBoundingClientRect().top+parseFloat(n.paddingTop)-(field.getBoundingClientRect().top+parseFloat(s.borderTopWidth)+parseFloat(s.paddingTop)-field.scrollTop))<=1, height:n.lineHeight===s.lineHeight,clipped:gutter.clientHeight===field.clientHeight,hidden:gutter.getAttribute('aria-hidden')==='true'};
  })()`);
  let result = await alignment();
  assert.equal(result.lines, "1\n2\n3\n4\n5");
  assert.ok(
    result.aligned && result.height && result.clipped && result.hidden,
    JSON.stringify(result),
  );
  const long = Array.from(
    { length: 120 },
    (_, i) => "Line " + i + " " + "source ".repeat(40),
  ).join("\n");
  await evaluate(`(()=>{
    const field=document.querySelector('#textarea-numbered');
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(field,${JSON.stringify(long)});
    field.dispatchEvent(new Event('input',{bubbles:true}));
  })()`);
  await waitFor(
    "document.querySelector('#textarea-numbered').parentElement.querySelector('[data-line-number-gutter]').textContent.endsWith('120')",
  );
  await evaluate(
    "(()=>{const field=document.querySelector('#textarea-numbered');field.scrollTop=200;field.scrollLeft=160;})()",
  );
  await pause(150);
  result = await alignment();
  assert.ok(
    result.aligned && result.height && result.clipped,
    JSON.stringify(result),
  );
  assert.ok(
    await evaluate("document.querySelector('#textarea-numbered').scrollLeft>0"),
  );
  await evaluate(
    "document.querySelector('#textarea-numbered').style.lineHeight='23px';document.querySelector('#textarea-numbered').style.fontSize='15px'",
  );
  await pause(150);
  result = await alignment();
  assert.ok(
    result.aligned && result.height && result.clipped,
    JSON.stringify(result),
  );
  // Check painted overlay thumbs at both scroll limits and confirm that the
  // line-number gutter and native resize handle are excluded from the track.
  await waitFor(
    "document.documentElement.hasAttribute('data-ss-overlay-scrollbars')",
  );
  await evaluate(
    "document.documentElement.style.setProperty('--ss-scrollbar-thumb','#ff00ff');document.documentElement.style.setProperty('--ss-scrollbar-thumb-hover','#ff00ff')",
  );
  const widerGutter =
    long + "\n" + Array.from({ length: 1000 }, () => "source").join("\n");
  for (const [id, source] of [
    ["textarea-default", long],
    ["textarea-numbered", long],
    ["textarea-numbered", widerGutter],
  ]) {
    await evaluate(`(()=>{
      const field=document.getElementById(${JSON.stringify(id)});
      Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(field,${JSON.stringify(source)});
      field.dispatchEvent(new Event('input',{bubbles:true}));
      field.scrollIntoView({block:'center',behavior:'instant'});
    })()`);
    await pause(100);
    for (const end of [false, true]) {
      const bounds = await evaluate(`(()=>{
        const e=document.getElementById(${JSON.stringify(id)});
        e.scrollTop=${end}?e.scrollHeight:0;
        e.scrollLeft=${end}?e.scrollWidth:0;
        const r=e.getBoundingClientRect();
        const gutter=e.parentElement.querySelector('[data-line-number-gutter]');
        const gutterEnd=gutter?gutter.getBoundingClientRect().right-r.left:0;
        const s=getComputedStyle(e);
        const clientLeft=r.left+e.clientLeft,clientTop=r.top+e.clientTop;
        return {left:Math.round(r.left),top:Math.round(r.top),width:Math.round(r.width),height:Math.round(r.height),horizontal:e.scrollWidth>e.clientWidth,gutterEnd,clientLeft,clientTop,clientRight:clientLeft+e.clientWidth,clientBottom:clientTop+e.clientHeight,trackLeft:gutter?gutter.getBoundingClientRect().right:clientLeft,resizeInset:s.resize==='none'?0:14,thumbSize:parseFloat(s.getPropertyValue('--ss-scrollbar-size')),verticalGap:e.offsetWidth-e.clientWidth-parseFloat(s.borderLeftWidth)-parseFloat(s.borderRightWidth),horizontalGap:e.offsetHeight-e.clientHeight-parseFloat(s.borderTopWidth)-parseFloat(s.borderBottomWidth)};
      })()`);
      assert.equal(bounds.verticalGap, 0, id + " vertical scrollbar gap");
      assert.equal(bounds.horizontalGap, 0, id + " horizontal scrollbar gap");
      await send("Input.dispatchMouseEvent", {
        type: "mouseMoved",
        x: bounds.left + bounds.width / 2,
        y: bounds.top + bounds.height / 2,
      });
      await pause(100);
      const tracks = await evaluate(
        `Object.fromEntries([...document.querySelectorAll('[data-ss-scrollbar-thumb]')].map(thumb=>{const r=thumb.getBoundingClientRect();return [thumb.dataset.ssScrollbarThumb,{left:r.left,top:r.top,right:r.right,bottom:r.bottom}]}))`,
      );
      assert.ok(
        tracks.vertical &&
          Math.abs(
            (end ? tracks.vertical.bottom : tracks.vertical.top) -
              (end
                ? bounds.clientBottom - bounds.resizeInset
                : bounds.clientTop),
          ) <= 1,
        JSON.stringify({ id, end, bounds, tracks }),
      );
      if (bounds.horizontal) {
        assert.ok(
          tracks.horizontal &&
            Math.abs(
              (end ? tracks.horizontal.right : tracks.horizontal.left) -
                (end
                  ? bounds.clientRight -
                    Math.max(bounds.resizeInset, bounds.thumbSize)
                  : bounds.trackLeft),
            ) <= 1,
          JSON.stringify({ id, end, bounds, tracks }),
        );
      }
      const { data } = await send("Page.captureScreenshot", {
        format: "png",
        fromSurface: true,
      });
      const painted = await evaluate(`(async()=>{
        const image=new Image();
        image.src='data:image/png;base64,'+${JSON.stringify(data)};
        await image.decode();
        const canvas=document.createElement('canvas');
        canvas.width=image.width;canvas.height=image.height;
        const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);
        const r=${JSON.stringify(bounds)};
        const pixels=ctx.getImageData(r.left,r.top,r.width,r.height).data;
        const vertical=[],horizontal=[];
        for(let y=0;y<r.height;y++)for(let x=0;x<r.width;x++){
          const i=(y*r.width+x)*4;
          if(pixels[i]===255&&pixels[i+1]===0&&pixels[i+2]===255){
            if(x>=r.width-6)vertical.push(y);
            if(y>=r.height-6)horizontal.push(x);
          }
        }
        const range=values=>values.length?[Math.min(...values),Math.max(...values)]:null;
        return {vertical:range(vertical),horizontal:range(horizontal)};
      })()`);
      assert.ok(
        painted.vertical &&
          painted.vertical[0] >= 1 &&
          painted.vertical[1] <= bounds.height - 2,
        JSON.stringify({ id, end, bounds, painted }),
      );
      if (bounds.horizontal)
        assert.ok(
          painted.horizontal &&
            painted.horizontal[0] >=
              Math.max(1, Math.floor(bounds.gutterEnd)) &&
            painted.horizontal[1] <= bounds.width - 2,
          JSON.stringify({ id, end, bounds, painted }),
        );
    }
  }
  await evaluate(
    "document.documentElement.style.removeProperty('--ss-scrollbar-thumb');document.documentElement.style.removeProperty('--ss-scrollbar-thumb-hover');location.hash='checkbox'",
  );
  await waitFor(
    "document.querySelector('main h1')?.textContent==='Checkbox'&&!!document.querySelector('.preview label:has(input[type=checkbox])')",
  );
  for (const font of [
    "system-ui",
    "var(--font-geist-sans)",
    "var(--font-inter)",
    '"Segoe UI"',
    "Arial",
  ]) {
    await evaluate(
      "document.documentElement.style.setProperty('--ss-font'," +
        JSON.stringify(font) +
        ");document.fonts.ready",
    );
    const offsets = await evaluate(`(()=>{
      return [...document.querySelectorAll('.preview label:has(input[type=checkbox]),.customization-preview label:has(input[type=checkbox])')].map(label=>{
        const text=label.lastElementChild,control=label.firstElementChild;
        const s=getComputedStyle(text),r=control.getBoundingClientRect();
        const marker=document.createElement('span');marker.style.cssText='display:inline-block;width:0;height:0;padding:0;border:0;margin:0;vertical-align:baseline';
        text.append(marker);const baseline=marker.getBoundingClientRect().top;marker.remove();
        const ctx=document.createElement('canvas').getContext('2d');
        ctx.font=s.fontWeight+' '+s.fontSize+' '+s.fontFamily;
        const ink=ctx.measureText(text.textContent);
        return {text:text.textContent,offset:baseline+(ink.actualBoundingBoxDescent-ink.actualBoundingBoxAscent)/2-(r.top+r.bottom)/2};
      });
    })()`);
    assert.ok(offsets.length >= 7);
    assert.ok(
      offsets.every((row) => Math.abs(row.offset) <= 1.5),
      JSON.stringify({ font, offsets }),
    );
  }
  // Reproduce the real documentation preview, not a synthetic focusable Card.
  // A focus-only paint on the enclosing tab panel used to obscure the corners.
  await evaluate(
    "document.documentElement.style.removeProperty('--ss-font');location.hash='alert-dialog'",
  );
  await waitFor(
    "document.querySelector('main h1')?.textContent==='Alert Dialog' && !!document.querySelector('.preview button')",
  );
  for (const theme of ["light", "dark"]) {
    await evaluate(
      "document.documentElement.dataset.theme=" +
        JSON.stringify(theme) +
        ";document.activeElement?.blur();document.querySelector('.preview').scrollIntoView({block:'center',behavior:'instant'})",
    );
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 2, y: 2 });
    await pause(250);
    const surface = () =>
      evaluate(
        `(()=>{const p=document.querySelector('.preview'),panel=p.closest('[role=tabpanel]'),outer=panel.parentElement.parentElement,s=getComputedStyle(outer),r=p.getBoundingClientRect();return {shadow:s.boxShadow,border:s.border,panelBackground:getComputedStyle(panel).backgroundColor,corners:[{x:r.left+scrollX-10,y:r.bottom+scrollY-30,width:40,height:40,scale:1},{x:r.right+scrollX-30,y:r.bottom+scrollY-30,width:40,height:40,scale:1}],position:{x:r.right-50,y:r.bottom-50}}})()`,
      );
    const before = await surface();
    // Capture sequentially: captureBeyondViewport can temporarily change the
    // capture viewport, so concurrent CDP requests can race each other.
    const capture = async () => {
      const images = [];
      for (const clip of before.corners) {
        const result = await send("Page.captureScreenshot", {
          format: "png",
          clip,
          captureBeyondViewport: true,
        });
        images.push(result.data);
      }
      return images;
    };
    const original = await capture();
    for (const type of ["mousePressed", "mouseReleased"])
      await send("Input.dispatchMouseEvent", {
        type,
        ...before.position,
        button: "left",
        clickCount: 1,
      });
    for (const type of ["keyDown", "keyUp"])
      await send("Input.dispatchKeyEvent", {
        type,
        key: "Escape",
        code: "Escape",
        windowsVirtualKeyCode: 27,
      });
    await pause(250);
    assert.ok(
      await evaluate(
        "document.activeElement.matches('[role=tabpanel]:focus-visible')",
      ),
      theme + " reproduction must actually focus the tab panel",
    );
    const after = await surface();
    assert.deepEqual(
      after,
      before,
      theme + " panel focus must preserve the original surface",
    );
    assert.deepEqual(
      await capture(),
      original,
      theme +
        " both painted rounded corners must remain pixel-identical after Escape",
    );
  }
  console.log(
    "Scoped radius presets, dropdown surfaces, light/dark tokens, logical line numbers, inset overlay scrollbar thumbs without reserved space and checkbox alignment across five fonts verified.",
  );
});
