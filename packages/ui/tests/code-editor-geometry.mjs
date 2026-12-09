import assert from "node:assert/strict";
import {
  withBrowser,
  pause,
  editorShortcut,
  setCodeEditorValue,
} from "./browser.mjs";
const url = process.env.DOCS_URL || "http://localhost:3100";
await withBrowser(async ({ send, evaluate, waitFor, click, escape }) => {
  const scope = ".preview [data-code-editor]";
  const select = async () => {
    await evaluate(
      "document.querySelector('.preview [data-code-editor] [role=textbox]').focus()",
    );
    await editorShortcut(send, "a");
    await pause(80);
  };
  const source = "#hello\n\n  hello\nhello";
  await send("Page.navigate", { url: url + "/#code-editor" });
  await waitFor(
    "!!document.querySelector('.preview [data-code-editor][data-ready=true] [role=textbox]')",
  );
  await setCodeEditorValue(
    { send, evaluate, waitFor },
    "Example code editor",
    source,
  );
  await waitFor(
    "document.querySelector('.preview [data-code-editor] .view-lines').textContent.includes('#hello')",
  );
  for (const theme of ["light", "dark"]) {
    await evaluate(
      "document.documentElement.dataset.theme=" + JSON.stringify(theme),
    );
    await select();
    const selection = await evaluate(
      `(()=>[...document.querySelectorAll('.preview [data-code-editor] .selected-text')].map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {x:r.x,y:r.y,w:r.width,h:r.height,radius:s.borderRadius,color:s.backgroundColor}}).filter(r=>r.w>0).sort((a,b)=>a.y-b.y))()`,
    );
    assert.equal(selection.length, 4, JSON.stringify(selection));
    const activeColor =
      theme === "light" ? "rgb(220, 232, 248)" : "rgb(38, 56, 76)";
    const inactiveColor =
      theme === "light" ? "rgb(232, 238, 247)" : "rgb(34, 45, 58)";
    for (let i = 0; i < selection.length; i++) {
      assert.equal(selection[i].color, activeColor);
      assert.equal(selection[i].radius, "0px");
      assert.equal(selection[i].h, 20);
      if (i > 0) {
        assert.ok(
          Math.abs(selection[i].y - selection[i - 1].y - selection[i - 1].h) <
            0.5,
          JSON.stringify(selection),
        );
        assert.ok(
          Math.min(
            selection[i].x + selection[i].w,
            selection[i - 1].x + selection[i - 1].w,
          ) > Math.max(selection[i].x, selection[i - 1].x),
          JSON.stringify(selection),
        );
      }
    }
    await evaluate(
      "document.querySelector('.preview [data-code-editor] button[aria-label=\"Find and replace\"]').focus()",
    );
    await waitFor(
      "getComputedStyle(document.querySelector('.preview [data-code-editor] .selected-text')).backgroundColor===" +
        JSON.stringify(inactiveColor),
    );
    await select();
  }
  await editorShortcut(send, "h");
  await waitFor(
    "!!document.querySelector('.preview [data-code-editor] [data-find-replace] input[aria-label=Replace]:not([hidden] *)')",
  );
  await waitFor("document.activeElement.getAttribute('aria-label')==='Find'");
  const find = scope + " input[aria-label=Find]";
  const replacement = scope + " input[aria-label=Replace]";
  await click(find);
  await send("Input.insertText", { text: "hello" });
  await waitFor(
    "document.querySelector('.preview [data-code-editor] [data-find-replace] [role=status]').textContent==='1 of 3'",
  );
  await click(replacement);
  await send("Input.insertText", { text: "world" });
  await click(scope + ' button[aria-label="Replace all matches"]');
  await waitFor(
    "document.querySelector('.preview [data-code-editor] .view-lines').textContent.includes('#world')",
  );
  await escape();
  await waitFor(
    "!document.querySelector('.preview [data-code-editor] [data-find-replace]')",
  );
  await waitFor("document.activeElement.getAttribute('role')==='textbox'");
  await editorShortcut(send, "z");
  await waitFor(
    "document.querySelector('.preview [data-code-editor] .view-lines').textContent.includes('#hello')",
  );
  await click(scope + ' button[aria-label="Expand editor"]');
  await waitFor(
    "document.querySelector('.preview [data-code-editor]').dataset.expanded==='true'",
  );
  await click(scope + ' button[aria-label="Exit fullscreen editor"]');
  await waitFor(
    "document.querySelector('.preview [data-code-editor]').dataset.expanded==='false'",
  );
  await waitFor(
    "!!document.querySelector('[data-code-editor][aria-label=\"Custom code editor\"][data-ready=true]')",
  );
  await evaluate(
    "document.querySelector('button[aria-label=\"Font family\"]').focus()",
  );
  await editorShortcut(send, "ArrowDown", 0);
  await waitFor(
    "!![...document.querySelectorAll('[role=option]')].find(e=>e.textContent==='Courier New, monospace')",
  );
  await evaluate(
    "[...document.querySelectorAll('[role=option]')].find(e=>e.textContent==='Courier New, monospace').click()",
  );
  await waitFor(
    "getComputedStyle(document.querySelector('[data-code-editor][aria-label=\"Custom code editor\"] .view-lines')).fontFamily.includes('Courier New')",
  );
  const custom = '[data-code-editor][aria-label="Custom code editor"]';
  const customSelector = JSON.stringify(custom);
  const toggleCheckbox = async (name) => {
    await evaluate(
      `(()=>{const label=[...document.querySelectorAll('label')].find(e=>e.textContent.trim()===${JSON.stringify(name)});if(!label)throw Error("Missing "+${JSON.stringify(name)});label.click()})()`,
    );
  };
  await toggleCheckbox("Custom actions");
  await waitFor(
    `document.querySelector(${customSelector}).querySelectorAll('button').length===0`,
  );
  await toggleCheckbox("Read only");
  await waitFor(
    `document.querySelector(${customSelector}).dataset.readOnly==='true'`,
  );
  for (const theme of ["light", "dark"]) {
    await evaluate(
      "document.documentElement.dataset.theme=" + JSON.stringify(theme),
    );
    await evaluate(
      `document.querySelector(${customSelector}+' [role=textbox]').focus()`,
    );
    const original = await evaluate(
      `document.querySelector(${customSelector}+' .view-lines').textContent`,
    );
    await send("Input.insertText", { text: "Not editable" });
    await waitFor(
      `!!document.querySelector(${customSelector}+' [data-read-only-feedback]')`,
    );
    const feedback = await evaluate(
      `(()=>{const root=document.querySelector(${customSelector}),tip=root.querySelector('[data-read-only-feedback]'),s=getComputedStyle(tip),r=tip.getBoundingClientRect(),host=root.querySelector('[data-editor-surface]').getBoundingClientRect();return {text:tip.textContent,background:s.backgroundColor,radius:s.borderRadius,border:s.borderTopWidth,shadow:s.boxShadow,visible:r.width>0&&r.height>0&&r.left>=host.left-1&&r.right<=host.right+1,native:[...root.querySelectorAll('.monaco-editor-overlaymessage')].every(e=>getComputedStyle(e).display==='none'),source:root.querySelector('.view-lines').textContent}})()`,
    );
    assert.equal(feedback.text, "This editor is read-only.");
    assert.equal(
      feedback.background,
      theme === "light" ? "rgb(255, 255, 255)" : "rgb(17, 17, 17)",
    );
    assert.equal(feedback.radius, "8px");
    assert.equal(feedback.border, "0px");
    assert.notEqual(feedback.shadow, "none");
    assert.ok(feedback.visible && feedback.native, JSON.stringify(feedback));
    assert.equal(feedback.source, original);
    await waitFor(
      `!document.querySelector(${customSelector}+' [data-read-only-feedback]')`,
    );
  }
  await toggleCheckbox("Custom actions");
  await toggleCheckbox("Disabled");
  await waitFor(
    `document.querySelector(${customSelector}).dataset.disabled==='true'`,
  );
  assert.ok(
    await evaluate(
      `(()=>{const root=document.querySelector(${customSelector});return root.querySelector('.monaco-editor').inert&&root.querySelector('button')?.closest('[inert]')!==null})()`,
    ),
  );
  await toggleCheckbox("Disabled");
  await toggleCheckbox("Read only");
  await waitFor(
    `document.querySelector(${customSelector}).dataset.readOnly==='false'`,
  );
  await click(custom + ' button[aria-label="Find and replace"]');
  await waitFor(
    `!!document.querySelector(${customSelector}+' [data-find-replace]')`,
  );
  await escape();
  await waitFor(
    `!document.querySelector(${customSelector}+' [data-find-replace]')`,
  );
  await evaluate("location.hash='markdown-playground'");
  await waitFor(
    "!!document.querySelector('[data-workspace=markdown] [data-code-editor][data-ready=true]')",
  );
  await setCodeEditorValue(
    { send, evaluate, waitFor },
    "Markdown source",
    "# Editor migration\n\nLive preview",
  );
  await waitFor(
    "document.querySelector('[aria-label=\"Live preview\"]').textContent.includes('Editor migration')",
  );
  const editorBox = () =>
    evaluate(
      "(()=>{const r=document.querySelector('[data-workspace=markdown] [data-code-editor]').getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()",
    );
  const initial = await editorBox();
  await editorShortcut(send, "f");
  await waitFor(
    "!!document.querySelector('[data-workspace=markdown] [data-find-replace]')",
  );
  assert.deepEqual(await editorBox(), initial);
  await escape();
  await waitFor(
    "!document.querySelector('[data-workspace=markdown] [data-find-replace]')",
  );
  assert.deepEqual(await editorBox(), initial);
  for (const width of [390, 320, 1440]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await pause(200);
    assert.ok(
      await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),
      "workspace width " + width,
    );
  }
  console.log(
    "CodeEditor: connected selection, font changes, custom toolbar, read-only feedback, disabled state, editing/undo, FindReplace, fullscreen, live playground and responsive layout verified.",
  );
});
