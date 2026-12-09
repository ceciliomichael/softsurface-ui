// Run with the docs server available at DOCS_URL.
import assert from "node:assert/strict";
import { withBrowser, pause } from "./browser.mjs";

const url = process.env.DOCS_URL || "http://localhost:3100";
await withBrowser(async ({ send, evaluate, waitFor, click, escape }) => {
  const resize = async (width, height = 900) => {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await pause(100);
  };
  const navigate = async (id, condition) => {
    await evaluate("location.hash=" + JSON.stringify(id));
    await waitFor(condition, id);
  };
  await resize(1440);
  await send("Page.navigate", { url: url + "/#components" });
  await waitFor(
    "document.querySelector('main h1')?.textContent==='Components'",
  );
  const ids = await evaluate(
    "[...document.querySelectorAll('.sidebar nav a[href^=\"#\"]')].map(a=>a.hash.slice(1)).filter(id=>id!=='components')",
  );
  assert.equal(new Set(ids).size, 95);
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    await resize(width);
    for (const [id, title] of [
      ["introduction", "Build with"],
      ["components", "Components"],
      ["button", "Button"],
      ["stepper", "Stepper"],
      ["sidebar", "Sidebar"],
      ["installation", "Installation"],
      ["markdown-guide", "Markdown syntax"],
      ["diagram-guide", "Diagram syntax"],
      ["chart-guide", "Chart syntax"],
      ["playground", "Playground"],
      ["diagram-playground", "Playground"],
      ["chart-playground", "Playground"],
    ]) {
      await navigate(
        id,
        "document.querySelector('main h1')?.textContent.startsWith(" +
          JSON.stringify(title) +
          ")" +
          (id === "playground" ||
          id === "diagram-playground" ||
          id === "chart-playground"
            ? "&&document.querySelector('[data-workspace]')?.dataset.workspace===" +
              JSON.stringify(
                id === "playground"
                  ? "markdown"
                  : id === "chart-playground"
                    ? "chart"
                    : "diagram",
              )
            : ""),
      );
      await pause(30);
      assert.ok(
        await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),
        id + " at " + width,
      );
      if (
        id === "playground" ||
        id === "diagram-playground" ||
        id === "chart-playground"
      ) {
        assert.ok(
          await evaluate(
            "document.documentElement.scrollHeight<=innerHeight+1",
          ),
          id + " vertical overflow at " + width,
        );
      }
    }
  }
  await resize(1440);
  await navigate(
    "playground",
    "document.querySelector('[data-workspace]')?.dataset.workspace==='markdown'",
  );
  assert.ok(
    await evaluate(
      "document.querySelector('[aria-label=\"Live preview\"]').clientWidth>=800",
    ),
  );
  assert.equal(
    await evaluate(
      "getComputedStyle(document.querySelector('nav[aria-label=\"Primary navigation\"] a[aria-current]'),'::after').content",
    ),
    "none",
  );
  assert.equal(
    await evaluate(
      "getComputedStyle(document.querySelector('nav[aria-label=\"Primary navigation\"] a[aria-current]')).textDecorationLine",
    ),
    "underline",
  );
  assert.equal(
    await evaluate(
      "getComputedStyle(document.querySelector('nav[aria-label=\"Primary navigation\"] a[aria-current]')).textDecorationThickness",
    ),
    "1.5px",
  );
  assert.ok(
    await evaluate(
      "parseFloat(getComputedStyle(document.querySelector('nav[aria-label=\"Primary navigation\"] a[aria-current]')).textUnderlineOffset)<=4",
    ),
  );
  const setSource = async (label, value) => {
    await evaluate(
      `(()=>{const el=document.querySelector('textarea[aria-label="'+${JSON.stringify(label)}+'"]');Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(el,${JSON.stringify(value)});el.dispatchEvent(new Event('input',{bubbles:true}));})()`,
    );
  };
  const longMarkdown =
    "# Scroll test\n\n" +
    Array.from(
      { length: 80 },
      (_, i) => "Paragraph " + i + ": " + "Long source content ".repeat(12),
    ).join("\n\n") +
    "\n\n| Column A | Column B |\n| --- | --- |\n| Cell A | Cell B |";
  await setSource("Markdown source", longMarkdown);
  await waitFor(
    "document.querySelector('[aria-label=\"Preview content\"]').textContent.includes('Paragraph 79')",
  );
  for (const theme of ["light", "dark"]) {
    await evaluate(`(()=>{
      document.documentElement.dataset.theme=${JSON.stringify(theme)};
      document.querySelector('textarea[aria-label="Markdown source"]').focus();
    })()`);
    await pause(200);
    const fieldStyle = await evaluate(`(()=>{
      const editor=document.querySelector('textarea[aria-label="Markdown source"]');
      const style=getComputedStyle(editor);
      return {outline:style.outlineStyle,shadow:style.boxShadow,radius:style.borderTopLeftRadius,border:style.borderTopColor};
    })()`);
    assert.equal(fieldStyle.outline, "none", theme);
    assert.notEqual(fieldStyle.shadow, "none", theme);
    assert.equal(fieldStyle.radius, "8px", theme);
    assert.equal(fieldStyle.border, "rgba(0, 0, 0, 0)", theme);
  }
  await evaluate(`(()=>{
    document.querySelector('textarea[aria-label="Markdown source"]').blur();
    document.documentElement.dataset.theme="light";
  })()`);
  const scrollResult = await evaluate(`(()=>{
    const editor=document.querySelector('textarea[aria-label="Markdown source"]');
    const preview=document.querySelector('[aria-label="Preview content"]');
    const controls=[...document.querySelectorAll('[data-workspace] [data-resizable-panel]>header,[data-workspace] [data-resizable-panel]>footer')];
    const initial=controls.map(e=>e.getBoundingClientRect().top);
    editor.scrollTop=250;editor.scrollLeft=100;
    const previewStill=preview.scrollTop===0;
    preview.scrollTop=300;
    return {editor:editor.scrollTop>0, horizontal:editor.scrollLeft>0,preview:preview.scrollTop>0,independent:previewStill&&editor.scrollTop===250,stationary:controls.every((e,i)=>e.getBoundingClientRect().top===initial[i]),page:document.documentElement.scrollHeight<=innerHeight+1};
  })()`);
  assert.ok(
    Object.values(scrollResult).every(Boolean),
    JSON.stringify(scrollResult),
  );
  await pause(100);
  assert.ok(
    await evaluate(`(()=>{
    const editor=document.querySelector('textarea[aria-label="Markdown source"]');
    const gutter=editor.parentElement.querySelector('[data-line-number-gutter]');
    return gutter.textContent.split('\\n').length===editor.value.split('\\n').length&&gutter.firstElementChild.style.transform==='translateY('+(-editor.scrollTop)+'px)'&&gutter.clientHeight===editor.clientHeight;
  })()`),
    "Playground line numbers stay synchronized",
  );
  for (const [width, height] of [
    [360, 640],
    [390, 844],
    [768, 600],
    [1440, 720],
  ]) {
    await resize(width, height);
    assert.ok(
      await evaluate(`(()=>{
      const workspace=document.querySelector('[data-workspace]');
      const editor=document.querySelector('textarea[aria-label="Markdown source"]');
      const footer=editor.closest('[data-line-numbered]').nextElementSibling;
      return document.documentElement.scrollHeight<=innerHeight+1&&workspace.getBoundingClientRect().bottom<=innerHeight+1&&footer.getBoundingClientRect().bottom<=innerHeight+1&&editor.clientHeight>40;
    })()`),
      "Fixed editor workspace at " + width + "x" + height,
    );
  }
  await resize(1440);
  await setSource("Markdown source", "# Workspace draft");
  await waitFor(
    "document.querySelector('[aria-label=\"Live preview\"]').textContent.includes('Workspace draft')",
  );
  await evaluate(
    "document.querySelector('[role=separator][aria-label=\"Resize editor and preview\"]').focus()",
  );
  const prior = await evaluate(
    "Number(document.activeElement.getAttribute('aria-valuenow'))",
  );
  await send("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "ArrowRight",
    code: "ArrowRight",
    windowsVirtualKeyCode: 39,
  });
  await waitFor(
    "Number(document.querySelector('[role=separator][aria-label=\"Resize editor and preview\"]').getAttribute('aria-valuenow'))>" +
      prior,
  );
  const ratio = await evaluate(
    "document.querySelector('[role=separator][aria-label=\"Resize editor and preview\"]').getAttribute('aria-valuenow')",
  );
  await click(
    'nav[aria-label="Playground mode"] a[href="#diagram-playground"]',
  );
  await waitFor(
    "document.querySelector('[data-workspace]')?.dataset.workspace==='diagram'",
  );
  assert.equal(
    await evaluate(
      "document.querySelector('[role=separator][aria-label=\"Resize editor and preview\"]').getAttribute('aria-valuenow')",
    ),
    ratio,
  );
  await setSource(
    "Diagram source",
    "flowchart TD\nA[Draft start] --> B[Draft end]",
  );
  await waitFor(
    "document.querySelector('svg[data-diagram-kind]')?.textContent.includes('Draft end')",
  );
  await click(
    'nav[aria-label="Playground mode"] a[href="#markdown-playground"]',
  );
  await waitFor(
    "document.querySelector('textarea[aria-label=\"Markdown source\"]')?.value==='# Workspace draft'",
  );
  await send("Page.reload");
  await waitFor(
    "document.querySelector('textarea[aria-label=\"Markdown source\"]')?.value==='# Workspace draft'",
  );
  await navigate(
    "diagram-playground",
    "document.querySelector('textarea[aria-label=\"Diagram source\"]')?.value.includes('Draft end')",
  );
  await click('button[aria-label="Reset source"]');
  await waitFor(
    "!document.querySelector('textarea[aria-label=\"Diagram source\"]').value.includes('Draft end')",
  );
  await resize(390);
  await click('button[aria-label="Preview only"]');
  await waitFor(
    "document.querySelector('[data-workspace]').dataset.mode==='preview'",
  );
  assert.ok(
    await evaluate(
      "document.querySelector('[aria-label=\"Live preview\"]').clientWidth>=340",
    ),
  );
  await resize(360, 640);
  assert.ok(
    await evaluate(`(()=>{
    const canvas=document.querySelector('[aria-label="Diagram canvas; scroll to pan"]');
    const panel=document.querySelector('[aria-label="Live preview"]');
    return canvas.clientHeight>40&&canvas.scrollWidth===canvas.clientWidth&&canvas.scrollHeight===canvas.clientHeight&&panel.lastElementChild.getBoundingClientRect().bottom<=innerHeight+1&&document.documentElement.scrollHeight<=innerHeight+1;
  })()`),
    "Diagram preview at 360x640",
  );
  await click('button[aria-label="Fit and center"]');
  await waitFor(
    `(()=>{const canvas=document.querySelector('[aria-label="Diagram canvas; scroll to pan"]'),svg=canvas.querySelector('svg[data-diagram-kind]'),a=svg.getBoundingClientRect(),b=canvas.getBoundingClientRect();return a.width<=canvas.clientWidth+1&&a.height<=canvas.clientHeight+1&&Math.abs(a.left+a.width/2-b.left-canvas.clientWidth/2)<2&&Math.abs(a.top+a.height/2-b.top-canvas.clientHeight/2)<2;})()`,
  );
  await click('button[aria-label="Expand workspace"]');
  await waitFor(
    "document.querySelector('button[aria-label=\"Exit expanded workspace\"]')!==null",
  );
  assert.ok(
    await evaluate(
      "document.querySelector('[data-workspace]').getBoundingClientRect().bottom<=innerHeight+1",
    ),
  );
  await click('button[aria-label="Exit expanded workspace"]');
  await resize(390);
  await click('button[aria-label="Editor only"]');
  await waitFor(
    "document.querySelector('[data-workspace]').dataset.mode==='source'",
  );
  await click('button[aria-label="Toggle navigation"]');
  await waitFor("!!document.querySelector('dialog[open] nav')");
  await escape();
  await waitFor("!document.querySelector('dialog[open]')");
  await resize(1440);
  await navigate(
    "markdown-playground",
    "document.querySelector('[data-workspace]')?.dataset.workspace==='markdown'",
  );
  await setSource(
    "Markdown source",
    "```diagram\nclassDiagram\nclass Repository\nclass Entity\nRepository --> Entity\n```",
  );
  await click('button[aria-label="Split view"]');
  await waitFor(
    "document.querySelector('[data-workspace]').dataset.mode==='split'&&!!document.querySelector('[aria-label=\"Live preview\"] svg[data-diagram-kind=\"class\"]')",
  );
  await click('button[aria-label="Preview width"]');
  await waitFor(
    "!!document.querySelector('[role=listbox][aria-label=\"Preview width\"]')",
  );
  await evaluate(
    '[...document.querySelectorAll(\'[role=listbox][aria-label="Preview width"] [role=option]\')].find(e=>e.textContent.includes("390px")).click()',
  );
  await pause(100);
  const embeddedHeader = `(()=>{
    const canvas=document.querySelector('[aria-label="Live preview"] [aria-label="Diagram canvas; scroll to pan"]');
    const header=canvas.parentElement.firstElementChild;
    const title=header.querySelector(':scope > strong'),toolbar=title.nextElementSibling;
    const range=document.createRange();range.selectNodeContents(title);
    const bounds=header.getBoundingClientRect();
    return title.textContent==='Diagram'&&range.getClientRects().length===1&&toolbar.getBoundingClientRect().top>=title.getBoundingClientRect().bottom&&[...toolbar.children].every(child=>{const r=child.getBoundingClientRect();return r.left>=bounds.left-.5&&r.right<=bounds.right+.5;});
  })()`;
  assert.ok(
    await evaluate(embeddedHeader),
    "Embedded diagram at 390px preview width",
  );
  await resize(360);
  await click('button[aria-label="Preview only"]');
  await waitFor(
    "document.querySelector('[data-workspace]').dataset.mode==='preview'",
  );
  assert.ok(
    await evaluate(embeddedHeader),
    "Embedded diagram at 360px viewport",
  );
  await resize(1440);
  await send("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "k",
    code: "KeyK",
    modifiers: 2,
    windowsVirtualKeyCode: 75,
  });
  await waitFor(
    "!!document.querySelector('dialog[open] input[aria-label=\"Search all documentation\"]')",
  );
  await evaluate(
    "(()=>{const el=document.querySelector('dialog[open] input');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,'button');el.dispatchEvent(new Event('input',{bubbles:true}));})()",
  );
  await waitFor(
    "!!document.querySelector('dialog[open] [data-command-id=\"button\"]')",
  );
  await click('dialog[open] [data-command-id="button"]');
  await waitFor(
    "document.querySelector('main h1')?.textContent==='Button'&&!document.querySelector('dialog[open]')",
  );
  await navigate(
    "button/api-reference",
    "document.querySelector('input[aria-label=\"Filter API properties\"]')!==null",
  );
  await pause(150);
  await evaluate(
    "(()=>{const el=document.querySelector('input[aria-label=\"Filter API properties\"]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,'variant');el.dispatchEvent(new Event('input',{bubbles:true}));})()",
  );
  await waitFor("document.querySelectorAll('.api-table tbody tr').length===1");
  assert.ok(
    await evaluate(
      "document.querySelector('.api-table tbody').textContent.includes('variant')",
    ),
  );
  await click('button[aria-label="Toggle color theme"]');
  await waitFor("document.documentElement.dataset.theme==='dark'");
  assert.ok(
    await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),
  );
  assert.ok(
    await evaluate("document.documentElement.scrollHeight>innerHeight"),
    "Reference pages retain document scrolling",
  );
  console.log(
    "Documentation shell, 48 responsive page checks, combined workspace, keyboard resize, persisted drafts, mobile navigation, search, API filtering and theme verified.",
  );
});
