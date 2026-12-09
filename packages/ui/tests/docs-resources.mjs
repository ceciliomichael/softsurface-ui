import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { withBrowser } from "./browser.mjs";

const base = process.env.DOCS_URL || "http://localhost:3100";
const generated = JSON.parse(
  await readFile(
    new URL("../../../apps/docs/src/content/generated.json", import.meta.url),
    "utf8",
  ),
);
const registry = JSON.parse(
  await readFile(new URL("../../cli/registry.json", import.meta.url), "utf8"),
);
async function request(pathname) {
  const response = await fetch(new URL(pathname, base));
  assert.equal(response.status, 200, pathname);
  return response;
}
const text = async (pathname) => (await request(pathname)).text();
const index = await text("/llms.txt");
const full = await text("/llms-full.txt");
assert.ok(index.startsWith("# SoftSurfaceUI"));
assert.ok(full.includes("# SoftSurfaceUI full reference"));
const publishedRegistry = await (await request("/docs/registry.json")).json();
assert.equal(publishedRegistry.version, generated.version);
assert.deepEqual(
  publishedRegistry.entries.map((entry) => entry.id).sort(),
  Object.keys(registry.components).sort(),
);
const pages = generated.pages;
const publicApi = pages.find((page) => page.id === "component-api").content;
const technicalApi = await text("/docs/reference/component-api.md");
assert.ok(
  publicApi.length < technicalApi.length / 2,
  "The public API guide must not embed the full engineering contract.",
);
assert.ok(technicalApi.includes("Public props and DOM access"));
assert.ok(
  full.includes(technicalApi.trim()),
  "Full reference must retain the detailed contract.",
);
assert.equal(new Set(pages.map((page) => page.path)).size, pages.length);
assert.equal(
  new Set(pages.map((page) => page.markdownPath)).size,
  pages.length,
);
const urls = new Set(
  [...index.matchAll(/\]\(([^)]+)\)/g)].map(
    (match) => new URL(match[1], base).pathname,
  ),
);
for (const page of pages)
  assert.ok(urls.has(page.markdownPath), page.id + " missing from llms.txt");
for (let start = 0; start < pages.length; start += 8) {
  await Promise.all(
    pages.slice(start, start + 8).map(async (page) => {
      const response = await request(page.markdownPath);
      assert.ok(
        response.headers.get("content-type")?.includes("text/markdown"),
        page.markdownPath,
      );
      assert.equal(await response.text(), page.content, page.markdownPath);
    }),
  );
}
for (const pathname of urls) {
  if (!pages.some((page) => page.markdownPath === pathname))
    await request(pathname);
}
for (const component of generated.components) {
  assert.deepEqual(
    component.exports,
    registry.components[component.id].exports,
  );
  assert.equal(component.entry, registry.components[component.id].entry);
  for (const id of component.installIds) assert.ok(registry.components[id], id);
}
const diagram = generated.components.find((c) => c.id === "diagram");
assert.ok(diagram.api[0].props.some((p) => p.name === "source"));
assert.ok(diagram.api[0].props.some((p) => p.name === "data"));

assert.equal(generated.skills.length, 1);
const skill = generated.skills[0];
assert.equal(skill.id, "softsurface-ui");
const skillBase = "/skills/" + skill.id;
const instruction = await text(skillBase + "/SKILL.md");
assert.ok(instruction.startsWith("---\nname: softsurface-ui\ndescription: "));
for (const [, ref] of instruction.matchAll(/\]\((references\/[^)]+)\)/g)) {
  const local = await readFile(
    new URL("../../../skills/softsurface-ui/" + ref, import.meta.url),
    "utf8",
  );
  assert.equal(
    await text(skillBase + "/" + ref),
    local.replaceAll("\r\n", "\n"),
  );
}
const references = await text(skillBase + "/references/components/index.md");
const links = [...references.matchAll(/\]\(([a-z0-9-]+\.md)\)/g)];
assert.equal(links.length, generated.components.length);
for (const [, ref] of links) {
  const local = await readFile(
    new URL(
      "../../../skills/softsurface-ui/references/components/" + ref,
      import.meta.url,
    ),
    "utf8",
  );
  assert.equal(
    await text(skillBase + "/references/components/" + ref),
    local.replaceAll("\r\n", "\n"),
  );
}
for (const pathname of [
  "/docs",
  "/docs/installation",
  "/docs/cli",
  "/docs/components",
  "/docs/components/button",
  "/docs/components/calendar",
  "/docs/components/data-flow-node",
  "/docs/markdown",
  "/docs/diagrams",
  "/docs/charts",
  "/docs/ai",
  "/docs/skills",
  "/docs/patterns",
  "/playground/diagram",
]) {
  const html = await text(pathname);
  assert.match(
    html,
    /<h1[^>]*>/,
    pathname + " must be readable without JavaScript",
  );
}
const missing = await fetch(base + "/docs/nonexistent-reference");
// Next Cache Components may stream the not-found boundary after HTTP headers.
assert.ok(
  missing.status === 404 ||
    (missing.status === 200 &&
      /noindex|NEXT_HTTP_ERROR_FALLBACK;404/.test(await missing.text())),
  "Unknown routes must resolve to the noindex not-found boundary.",
);
await withBrowser(async ({ send, evaluate, waitFor, click }) => {
  await send("Page.navigate", { url: base + "/docs/components/button" });
  await waitFor("document.querySelector('main h1')?.textContent==='Button'");
  await waitFor(
    "!!document.querySelector('button[aria-label=\"Documentation actions\"]')",
  );
  await send("Browser.grantPermissions", {
    permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"],
    origin: base,
  });
  // Wait for the prerendered client component to hydrate before interacting.
  for (let attempt = 0; attempt < 10; attempt++) {
    if (
      await evaluate(
        "!!document.querySelector('[role=menu][aria-label=\"Documentation actions\"]')",
      )
    )
      break;
    await click('button[aria-label="Documentation actions"]');
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
  await waitFor(
    "[...document.querySelectorAll('[role=menuitem]')].some(item=>item.textContent.trim()==='Copy page')",
  );
  await click("[role=menuitem]:first-of-type");
  await waitFor(
    "document.querySelector('main')?.textContent.includes('Page copied.')",
  );
  const copied = await evaluate("navigator.clipboard.readText()");
  assert.equal(
    copied.replaceAll("\r\n", "\n"),
    pages.find((page) => page.id === "button").content,
  );
  await send("Page.navigate", { url: base + "/#diagram/api-reference" });
  await waitFor(
    "location.pathname==='/docs/components/diagram'&&location.hash==='#api-reference'&&document.querySelector('main h1')?.textContent==='Diagram'",
  );
  await send("Page.navigate", { url: base + "/docs/ai" });
  await waitFor(
    "document.querySelector('main h1')?.textContent==='Agent integration'",
  );
  await waitFor(
    "!!document.querySelector('a[href=\"/skills/softsurface-ui/SKILL.md\"]')",
  );
  assert.ok(
    await evaluate(
      "document.querySelector('main').textContent.includes('npx skills add ceciliomichael/softsurface-ui --skill softsurface-ui')",
    ),
  );
  assert.equal(
    await evaluate(
      "Array.from(document.querySelectorAll('nav[aria-label=\"Primary navigation\"] a')).map(a=>a.textContent.trim()).join(',')",
    ),
    "Docs,Components,Playground",
  );
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await waitFor("document.documentElement.scrollWidth<=innerWidth+1");
});
console.log(
  "Verified " +
    pages.length +
    " Markdown resources, " +
    generated.components.length +
    " registry entries, one complete repository skill, direct HTML routes, legacy links and page copying.",
);
