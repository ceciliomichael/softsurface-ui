// Run with the docs server available at DOCS_URL.
import assert from "node:assert/strict";
import {
  withBrowser,
  pause,
  setCodeEditorValue,
  editorShortcut,
} from "./browser.mjs";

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
    const routes = {
      introduction: "/",
      components: "/docs/components",
      installation: "/docs/installation",
      "component-api": "/docs/component-api",
      "markdown-guide": "/docs/markdown",
      "diagram-guide": "/docs/diagrams",
      "chart-guide": "/docs/charts",
      playground: "/playground/markdown",
      "markdown-playground": "/playground/markdown",
      "diagram-playground": "/playground/diagram",
      "chart-playground": "/playground/chart",
    };
    const [page, section] = id.split("/");
    await send("Page.navigate", {
      url:
        url +
        (routes[page] ?? "/docs/components/" + page) +
        (section ? "#" + section : ""),
    });
    await waitFor(condition, id);
  };
  await resize(1440);
  await send("Page.navigate", { url: url + "/#components" });
  await waitFor(
    "document.querySelector('main h1')?.textContent==='Component catalog'",
  );
  const ids = await evaluate(
    "[...document.querySelectorAll('.sidebar nav a[data-doc-component]')].map(a=>a.dataset.docPage).filter(id=>id!=='components')",
  );
  assert.equal(new Set(ids).size, 97);
  const componentNav = '.sidebar nav[data-nav-section="components"]';
  const docsNav = '.sidebar nav[data-nav-section="docs"]';
  const actions =
    componentNav +
    ' [data-sidebar-group]:has(a[data-doc-page="button"]) button[aria-expanded]';
  assert.equal(
    await evaluate(
      "document.querySelectorAll(" +
        JSON.stringify(componentNav + " [aria-expanded=false]") +
        ").length",
    ),
    0,
  );
  assert.equal(
    await evaluate(
      "document.querySelectorAll(" +
        JSON.stringify(componentNav + ' a[data-doc-page="installation"]') +
        ").length",
    ),
    0,
  );
  await pause(300);
  await click(actions);
  await waitFor(
    "document.querySelector(" +
      JSON.stringify(actions) +
      ")?.getAttribute('aria-expanded')==='false'",
  );
  await navigate(
    "installation",
    "document.querySelector('main h1')?.textContent==='Installation'",
  );
  assert.ok(
    await evaluate(
      "!!document.querySelector(" +
        JSON.stringify(docsNav + ' a[data-doc-page="installation"]') +
        ")",
    ),
  );
  assert.equal(
    await evaluate(
      "document.querySelectorAll('.sidebar [data-doc-component]').length",
    ),
    0,
  );
  assert.equal(
    await evaluate(
      "document.querySelectorAll('.sidebar a[data-doc-page=components]').length",
    ),
    0,
  );
  await navigate(
    "components",
    "document.querySelector('main h1')?.textContent==='Component catalog'",
  );
  await waitFor(
    "document.querySelector(" +
      JSON.stringify(actions) +
      ")?.getAttribute('aria-expanded')==='false'",
  );
  await navigate(
    "button",
    "document.querySelector('main h1')?.textContent==='Button'",
  );
  await waitFor(
    "document.querySelector(" +
      JSON.stringify(actions) +
      ")?.getAttribute('aria-expanded')==='true'",
  );
  const lastId = ids.at(-1);
  await navigate(
    lastId,
    "!!document.querySelector(" +
      JSON.stringify(
        '.sidebar a[aria-current=page][data-doc-page="' + lastId + '"]',
      ) +
      ")",
  );
  await waitFor(
    `(()=>{const nav=document.querySelector('.sidebar nav');const active=nav.querySelector('a[aria-current=page]');const outer=nav.getBoundingClientRect(),inner=active.getBoundingClientRect();return nav.scrollTop>0&&inner.top>=outer.top-1&&inner.bottom<=outer.bottom+1})()`,
  );
  for (const theme of ["light", "dark"]) {
    await evaluate(
      "document.documentElement.dataset.theme=" + JSON.stringify(theme),
    );
    assert.ok(
      await evaluate(
        "getComputedStyle(document.querySelector('.sidebar a[aria-current=page]')).backgroundColor!=='rgba(0, 0, 0, 0)'",
      ),
    );
  }
  await evaluate("document.documentElement.dataset.theme='light'");
  await resize(390);
  await pause(150);
  await click('button[aria-label="Toggle navigation"]');
  await waitFor(
    "!!document.querySelector('dialog[open] nav[data-nav-section=components]')",
  );
  assert.equal(
    await evaluate(
      "document.querySelectorAll('dialog[open] a[data-doc-page=installation]').length",
    ),
    0,
  );
  // Let the drawer transition and active-item reveal finish before clicking.
  await pause(350);
  await evaluate("document.querySelector('dialog[open] nav').scrollTop=0");
  await click('dialog[open] a[data-doc-page="docs-introduction"]');
  await waitFor(
    "location.pathname==='/docs'&&!document.querySelector('dialog[open]')",
  );
  await click('button[aria-label="Toggle navigation"]');
  await waitFor(
    "!!document.querySelector('dialog[open] nav[data-nav-section=docs]')",
  );
  assert.equal(
    await evaluate(
      "document.querySelectorAll('dialog[open] [data-doc-component]').length",
    ),
    0,
  );
  assert.ok(
    await evaluate(
      "!!document.querySelector('dialog[open] a[data-doc-page=components]')",
    ),
  );
  await escape();
  await waitFor("!document.querySelector('dialog[open]')");
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    await resize(width);
    for (const [id, title] of [
      ["introduction", "Build with"],
      ["components", "Component catalog"],
      ["button", "Button"],
      ["stepper", "Stepper"],
      ["sidebar", "Sidebar"],
      ["installation", "Installation"],
      ["component-api", "Component API"],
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
      if (id === "component-api") {
        const geometry = await evaluate(`(()=>{
          const sidebar = document.querySelector('.sidebar');
          const header = document.querySelector('header').getBoundingClientRect();
          const title = document.querySelector('main h1').getBoundingClientRect();
          const side = sidebar.getBoundingClientRect();
          return {visible:getComputedStyle(sidebar).display!=='none',position:getComputedStyle(sidebar).position,offset:Math.round(side.top-header.bottom),left:side.left,titleTop:title.top};
        })()`);
        if (width < 1024) {
          assert.equal(
            geometry.visible,
            false,
            "Desktop sidebar must not precede mobile content.",
          );
          assert.ok(geometry.titleTop < 200, JSON.stringify(geometry));
        } else {
          assert.equal(geometry.position, "sticky");
          assert.ok(Math.abs(geometry.offset) < 2, JSON.stringify(geometry));
          assert.ok(
            Math.abs(geometry.left) < 2,
            "Sidebar must remain flush with the viewport at " + width,
          );
        }
      }
      if (id === "component-api" || id === "stepper") {
        const footer = await evaluate(`(()=>{
          const nav = document.querySelector('nav[aria-label="Adjacent guides"], nav[aria-label="Adjacent components"]');
          return [...nav.querySelectorAll('a')].map(link => {
            const bounds = link.getBoundingClientRect();
            const label = link.querySelector('span').getBoundingClientRect();
            const arrow = link.querySelector('svg').getBoundingClientRect();
            const style = getComputedStyle(link);
            return {height:bounds.height,width:bounds.width,contentWidth:label.width+arrow.width,arrowGap:Math.max(label.left-arrow.right,arrow.left-label.right),shadow:style.boxShadow};
          });
        })()`);
        assert.equal(footer.length, 2);
        for (const link of footer) {
          assert.equal(link.shadow, "none");
          assert.ok(
            link.height >= 44 && link.height <= 70,
            JSON.stringify(link),
          );
          assert.ok(link.width - link.contentWidth <= 32, JSON.stringify(link));
          assert.ok(link.arrowGap <= 10, JSON.stringify(link));
        }
      }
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
    "none",
  );
  assert.ok(
    await evaluate(
      "getComputedStyle(document.querySelector('nav[aria-label=\"Primary navigation\"] a[aria-current]')).backgroundColor!=='rgba(0, 0, 0, 0)'",
    ),
  );
  const setSource = (label, value) =>
    setCodeEditorValue({ send, evaluate, waitFor }, label, value);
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
  const editorSelector = '[data-code-editor][aria-label="Markdown source"]';
  for (const theme of ["light", "dark"]) {
    await evaluate(
      "document.documentElement.dataset.theme=" + JSON.stringify(theme),
    );
    await evaluate(
      "document.querySelector(" +
        JSON.stringify(editorSelector + " [role=textbox]") +
        ").focus()",
    );
    await pause(150);
    const style = await evaluate(
      `(()=>{const s=getComputedStyle(document.querySelector(${JSON.stringify(editorSelector)}));return {outline:s.outlineStyle,shadow:s.boxShadow,radius:s.borderTopLeftRadius,border:s.borderTopWidth}})()`,
    );
    assert.equal(style.outline, "none", theme);
    assert.equal(style.shadow, "none", theme);
    assert.equal(style.radius, "14px", theme);
    assert.equal(style.border, "1px", theme);
  }
  await evaluate("document.documentElement.dataset.theme='light'");
  await editorShortcut(send, "Home");
  await pause(100);
  const controls = () =>
    evaluate(
      "[...document.querySelectorAll('[data-workspace] [data-resizable-panel]>header,[data-workspace] [data-resizable-panel]>footer')].map(e=>e.getBoundingClientRect().top)",
    );
  const initial = await controls();
  const point = await evaluate(
    `(()=>{const r=document.querySelector(${JSON.stringify(editorSelector + " [data-editor-surface]")}).getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`,
  );
  const firstNumber = () =>
    evaluate(
      "document.querySelector(" +
        JSON.stringify(editorSelector + " .line-numbers") +
        ")?.textContent",
    );
  const before = await firstNumber();
  await send("Input.dispatchMouseEvent", {
    type: "mouseWheel",
    ...point,
    deltaY: 300,
    deltaX: 150,
  });
  await waitFor(
    "document.querySelector(" +
      JSON.stringify(editorSelector + " .line-numbers") +
      ")?.textContent!==" +
      JSON.stringify(before),
  );
  const after = await firstNumber();
  assert.equal(
    await evaluate(
      "document.querySelector('[aria-label=\"Preview content\"]').scrollTop",
    ),
    0,
  );
  await evaluate(
    "document.querySelector('[aria-label=\"Preview content\"]').scrollTop=300",
  );
  assert.ok(
    await evaluate(
      "document.querySelector('[aria-label=\"Preview content\"]').scrollTop>0",
    ),
  );
  assert.equal(await firstNumber(), after);
  assert.deepEqual(await controls(), initial);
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
      const editor=document.querySelector('[data-code-editor][aria-label="Markdown source"]');
      const footer=editor.nextElementSibling;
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
    'nav[aria-label="Playground mode"] a[href="/playground/diagram"]',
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
    'nav[aria-label="Playground mode"] a[href="/playground/markdown"]',
  );
  await waitFor(
    "document.querySelector('[aria-label=\"Live preview\"]')?.textContent.includes('Workspace draft')",
  );
  await send("Page.reload");
  await waitFor(
    "document.querySelector('[aria-label=\"Live preview\"]')?.textContent.includes('Workspace draft')",
  );
  await navigate(
    "diagram-playground",
    "document.querySelector('svg[data-diagram-kind]')?.textContent.includes('Draft end')",
  );
  await click('button[aria-label="Reset source"]');
  await waitFor(
    "!!document.querySelector('svg[data-diagram-kind]')&&!document.querySelector('svg[data-diagram-kind]').textContent.includes('Draft end')",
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
  await waitFor(
    "document.querySelectorAll('#api-reference > div .api-table tbody tr').length===1",
  );
  assert.ok(
    await evaluate(
      "document.querySelector('#api-reference > div .api-table tbody').textContent.includes('variant')",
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
