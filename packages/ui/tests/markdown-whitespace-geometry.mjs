// Run against the docs server (DOCS_URL defaults to localhost:3100).
import assert from "node:assert/strict";
import { withBrowser, pause } from "./browser.mjs";

const blocks = [
  ["paragraph", "Text **bold**\nSecond line"],
  ["headings", "# One\n## Two\n### Three\n#### Four\n##### Five\n###### Six"],
  ["list", "- First\n\n  - Nested\n\n- Last"],
  ["ordered list", "3. First\n4. Last"],
  ["task list", "- [x] Done\n\n- [ ] Pending"],
  ["quote", "> Hello\n>> Nested hello\n> Hi"],
  ["quote gaps", ">\n> Hello\n>\n>\n> Last\n>"],
  ["callout", "> [!TIP]\n> First\n>\n>\n> Last"],
  ["table", "| A | B |\n| --- | --- |\n| 1 | 2 |"],
  ["rule", "---"],
  ["image", "![Preview](/markdown-preview.svg)"],
  ["code", "```text\nfirst\n\n  literal\n```"],
  ["flowchart", "```diagram\nflowchart TD\nA-->B\n```"],
  ["pie", '```diagram\npie\n"A": 1\n"B": 2\n```'],
  ["xy", "```diagram\nxychart-beta\nx-axis [Jan, Feb]\nbar [2, 3]\n```"],
  ["gantt", "```diagram\ngantt\nsection Plan\nTask :2026-12-01, 2d\n```"],
  ["math", "$$\nx^2+y^2\n$$"],
  ["file tree", "```filetree\nsrc/\n\n  app.ts\n```"],
  ["details", ":::details[More]{open=true}\n\nFirst\n\n\nLast\n\n:::"],
  [
    "tabs",
    "::::tabs\n:::tab[First]\nA\n\n\nB\n:::\n\n:::tab[Second]\nC\n:::\n::::",
  ],
  ["accordion", "::::accordion\n:::section[First]\nA\n\nB\n:::\n::::"],
  [
    "steps",
    "::::steps\n:::step[First]\nA\n\nB\n:::\n:::step[Next]\nC\n:::\n::::",
  ],
  [
    "timeline",
    "::::timeline\n:::event[Release]{date=2026-12-01}\nA\n\nB\n:::\n::::",
  ],
  [
    "cards",
    "::::cards\n:::card[First]\nA\n\nB\n:::\n\n:::card[Next]\nC\n:::\n::::",
  ],
  [
    "figure",
    ":::figure[Caption]\n![Example](/markdown-preview.svg)\n\n\nFigure text\n:::",
  ],
  ["image preview", "::image[Expand]{src=/markdown-preview.svg}"],
  ["video", "::video[Clip]{src=/markdown-demo.webm}"],
  ["audio", "::audio[Clip]{src=/markdown-demo.wav}"],
  ["attachment", "::attachment[Report]{href=/report.pdf}"],
  ["link preview", "::link-preview[Docs]{href=https://example.com}"],
  [
    "properties",
    ":::properties\n::property[content]{type=string description=Source}\n:::",
  ],
  ["API", ":::api\n::property[size]{type=string default=md}\n:::"],
  ["preview", ":::preview{name=unregistered}\nPreview fallback\n:::"],
  [
    "definitions",
    ":::definitions\n::term[Term]\n\n::description[Definition]\n:::",
  ],
  ["custom callout", ":::callout[Custom]{type=warning}\nA\n\nB\n:::"],
  [
    "inline directives",
    ":badge[Stable]{tone=success} :kbd[Ctrl+K] :highlight[Highlight] :underline[Under] :sup[2] :sub[3] :abbr[UI]{title='User interface'}",
  ],
  ["toc", "::toc"],
];

await withBrowser(async ({ send, evaluate, waitFor }) => {
  const url = process.env.DOCS_URL || "http://localhost:3100";
  const selector = '[aria-label="Live preview"] [data-preserve-whitespace]';
  const root = `document.querySelector(${JSON.stringify(selector)})`;
  await send("Page.navigate", { url: url + "/#markdown-playground" });
  await waitFor(
    "!!document.querySelector('textarea[aria-label=\"Markdown source\"]')",
  );
  const toggle = `[...document.querySelectorAll('[data-workspace] label')].find(e=>e.textContent.trim()==='Preserve whitespace').querySelector('input')`;
  await waitFor(`!!(${toggle})`);
  await evaluate(`if(!(${toggle}).checked)(${toggle}).click()`);
  await waitFor(`!!${root}`);
  const changeSource = async (source) => {
    await evaluate(
      `(()=>{const el=document.querySelector('textarea[aria-label="Markdown source"]');Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(el,${JSON.stringify(source)});el.dispatchEvent(new Event('input',{bubbles:true}));})()`,
    );
  };
  const setSource = async (source, marker) => {
    await changeSource(source);
    if (marker)
      await waitFor(`${root}?.textContent.includes(${JSON.stringify(marker)})`);
    await pause(70);
    await evaluate(
      `${root}.querySelectorAll('img').forEach(img=>img.loading='eager')`,
    );
    await waitFor(
      `[...${root}.querySelectorAll('img')].every(img=>img.complete)`,
    );
    await pause(50);
  };
  async function report(label, expected) {
    const geometry = await evaluate(`(()=>{
      const doc=${root}, rect=doc.getBoundingClientRect(), elements=[...doc.children], gaps=[];
      for(const element of doc.querySelectorAll('[data-md-blank-lines]')){
        if(!element.getClientRects().length)continue;
        const r=element.getBoundingClientRect(), count=Number(element.dataset.mdBlankLines);
        const style=getComputedStyle(element), previous=element.previousElementSibling,next=element.nextElementSibling;
        gaps.push({count,height:r.height,lineHeight:parseFloat(style.lineHeight),
          before:previous?.getClientRects().length?r.top-previous.getBoundingClientRect().bottom:null,
          after:next?.getClientRects().length&&next.tagName!=='FIGCAPTION'?next.getBoundingClientRect().top-r.bottom:null});
      }
      const topGaps=elements.filter(e=>e.hasAttribute('data-md-blank-lines')).map(e=>Number(e.dataset.mdBlankLines));
      const edges=elements.slice(1).map((e,i)=>e.getBoundingClientRect().top-elements[i].getBoundingClientRect().bottom);
      return {topGaps,gaps,edges,leading:elements[0]?.getBoundingClientRect().top-rect.top,
        trailing:rect.bottom-elements.at(-1)?.getBoundingClientRect().bottom,overflow:document.documentElement.scrollWidth-innerWidth};
    })()`);
    assert.deepEqual(geometry.topGaps, expected, label + " source gaps");
    for (const gap of geometry.gaps) {
      assert.ok(
        Math.abs(gap.height - gap.count * gap.lineHeight) < 1.2,
        label + " spacer height " + JSON.stringify(gap),
      );
      if (gap.before !== null)
        assert.ok(
          Math.abs(gap.before) < 1.2,
          label + " duplicate preceding margin " + JSON.stringify(gap),
        );
      if (gap.after !== null)
        assert.ok(
          Math.abs(gap.after) < 1.2,
          label + " duplicate following margin " + JSON.stringify(gap),
        );
    }
    assert.ok(
      geometry.edges.every((gap) => Math.abs(gap) < 1.2),
      label + " unexpected block margin " + JSON.stringify(geometry.edges),
    );
    assert.ok(
      Math.abs(geometry.leading) < 1.2 && Math.abs(geometry.trailing) < 1.2,
      label + " leading/trailing gap outside source flow",
    );
    assert.ok(geometry.overflow <= 1, label + " page overflow");
  }
  for (const [index, [name, block]] of blocks.entries()) {
    const tail = "Tail fixture " + index;
    await setSource(
      "\n\n## Before\n\n\n" + block + "\n\n\n\n" + tail + "\n\n",
      tail,
    );
    await report(name, [2, 2, 3, 2]);
  }
  const mixed = blocks.map(([, source]) => source).join("\n\n\n\n");
  for (const [width, height] of [
    [1440, 900],
    [390, 700],
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await pause(150);
    await evaluate(
      "document.querySelector('button[aria-label=\"Preview only\"]').click()",
    );
    await waitFor(
      "document.querySelector('[data-workspace]').dataset.mode==='preview'",
    );
    for (const theme of ["light", "dark"]) {
      await evaluate(
        "document.documentElement.dataset.theme=" + JSON.stringify(theme),
      );
      const marker = "Mixed " + width + " " + theme;
      await setSource("\n\n" + mixed + "\n\n\n\n" + marker + "\n\n", marker);
      await report(marker, [2, ...Array(blocks.length).fill(3), 2]);
      const layout = await evaluate(`(()=>{
        const doc=${root}, q=[...doc.querySelectorAll('blockquote')].find(e=>e.querySelector(':scope > blockquote'));
        const list=doc.querySelector('ul'), items=list.querySelectorAll(':scope > li');
        const itemGap=items[1].getBoundingClientRect().top-items[0].getBoundingClientRect().bottom;
        return {quote:[...q.children].map(e=>e.tagName),shallow:q.lastElementChild.textContent, itemGap,lh:parseFloat(getComputedStyle(list).lineHeight)};
      })()`);
      assert.deepEqual(layout.quote, ["P", "BLOCKQUOTE", "P"]);
      assert.equal(layout.shallow, "Hi");
      assert.ok(
        Math.abs(layout.itemGap - layout.lh) < 1.2,
        JSON.stringify(layout),
      );
    }
  }
  await setSource("First\nSecond  \nThird\\\nFourth", "Fourth");
  const lines = await evaluate(
    `(()=>{const p=${root}.querySelector('p'),walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),ys=[];let node;while(node=walker.nextNode()){if(!node.textContent.trim())continue;const range=document.createRange();range.selectNodeContents(node);ys.push(range.getBoundingClientRect().top)}return {ys,lineHeight:parseFloat(getComputedStyle(p).lineHeight),breaks:p.querySelectorAll('br').length}})()`,
  );
  assert.equal(lines.breaks, 3);
  assert.equal(lines.ys.length, 4);
  for (let i = 1; i < lines.ys.length; i++)
    assert.ok(
      Math.abs(lines.ys[i] - lines.ys[i - 1] - lines.lineHeight) < 1.2,
      JSON.stringify(lines),
    );
  await setSource("# Heading\nText\n```text\ncode\n```\nAfter", "After");
  await report("adjacent blocks", []);
  await setSource("  \n\t\n", null);
  await waitFor(
    `${root}.querySelector('[data-md-blank-lines]')?.dataset.mdBlankLines==='3'`,
  );
  await report("whitespace-only", [3]);
  await evaluate(`(${toggle}).click()`);
  await waitFor(`!${root}`);
  await changeSource("Standard\nparagraph");
  await waitFor(
    "document.querySelector('[aria-label=\"Live preview\"]').textContent.includes('Standard')",
  );
  assert.ok(
    await evaluate(
      '!document.querySelector(\'[aria-label="Live preview"] p br, [aria-label="Live preview"] [data-md-blank-lines]\')',
    ),
  );
  console.log(
    blocks.length +
      " individual block fixtures, mixed documents at desktop/mobile in light/dark, exact blank line heights, nested list/quote spacing, hard/soft breaks and standard-mode toggle verified.",
  );
});
