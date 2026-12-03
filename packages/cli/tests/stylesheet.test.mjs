import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { planStylesheet, applyStylesheet } from "../lib/stylesheet.mjs";
import { openProject } from "../lib/project.mjs";

const cli = fileURLToPath(
  new URL("../bin/softsurface-ui.mjs", import.meta.url),
);
const generator = fileURLToPath(
  new URL("../scripts/build-registry.mjs", import.meta.url),
);

async function fixture(dependencies, files, check) {
  const root = await mkdtemp(path.join(tmpdir(), "ss-css-"));
  try {
    await writeFile(
      path.join(root, "package.json"),
      JSON.stringify({ dependencies }),
    );
    for (const [name, source] of Object.entries(files)) {
      const target = path.join(root, name);
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, source);
    }
    const project = await openProject(root, true);
    const read = (name) => readFile(path.join(root, name), "utf8");
    await check(project, read);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}

test("Next App Router and Pages Router detect arbitrary global stylesheet names", async () => {
  for (const entry of ["src/app/layout.tsx", "pages/_app.tsx"]) {
    const name = path.posix.join(path.posix.dirname(entry), "custom.css");
    const original = '@charset "UTF-8";\r\nbody { color: red; }\r\n';
    await fixture(
      { next: "16" },
      { [entry]: 'import "./custom.css";\n', [name]: original },
      async (project, read) => {
        const plan = await planStylesheet(project);
        assert.equal(plan.name, name);
        await applyStylesheet(project, plan);
        const result = await read(name);
        assert.ok(result.startsWith('@charset "UTF-8";\r\n@import "'));
        assert.ok(result.endsWith("body { color: red; }\r\n"));
        assert.equal(
          JSON.parse(await read("softsurface.json")).globalCss,
          name,
        );
        const second = await planStylesheet(await openProject(project.root));
        assert.equal(second.target, undefined);
        await applyStylesheet(project, second);
        assert.equal(await read(name), result);
      },
    );
  }
});

test("Vite HTML identifies a nonstandard entry; CSS modules are excluded", async () => {
  await fixture(
    { vite: "7" },
    {
      "index.html": '<script type="module" src="/client/start.tsx"></script>',
      "client/start.tsx": 'import "./site.css";\nimport "./style.module.css";',
      "client/site.css": "body {}",
      "client/style.module.css": ".button {}",
      "src/main.tsx": 'import "./unused.css";',
      "src/unused.css": "body {}",
    },
    async (project) => {
      assert.equal((await planStylesheet(project)).name, "client/site.css");
    },
  );
});

test("CRA, Remix and React Router root entries are supported", async () => {
  for (const [deps, entry] of [
    [{ "react-scripts": "5" }, "src/index.tsx"],
    [{ "@remix-run/react": "2" }, "app/root.tsx"],
    [{ "@react-router/dev": "7" }, "app/root.tsx"],
  ]) {
    const name = path.posix.join(path.posix.dirname(entry), "base.css");
    await fixture(
      deps,
      { [entry]: 'import "./base.css";', [name]: "" },
      async (project) => {
        assert.equal((await planStylesheet(project)).name, name);
      },
    );
  }
});

test("ambiguous and missing stylesheet detection is non-destructive; explicit selection works", async () => {
  await fixture(
    {},
    {
      "src/index.tsx": 'import "./a.css";\nimport "./b.css";',
      "src/a.css": "a {}",
      "src/b.css": "b {}",
    },
    async (project, read) => {
      assert.match((await planStylesheet(project)).message, /Multiple/);
      const plan = await planStylesheet(project, "src/b.css");
      await applyStylesheet(project, plan);
      assert.equal(await read("src/a.css"), "a {}");
      assert.match(
        await read("src/b.css"),
        /^@import ".\/components\/ui\/styles\/globals.css";\n/,
      );
      await assert.rejects(
        planStylesheet(project, "../outside.css"),
        /Unsafe path/,
      );
      await assert.rejects(planStylesheet(project, "missing.css"), /not found/);
    },
  );
  await fixture({}, {}, async (project) => {
    assert.match(
      (await planStylesheet(project)).message,
      /No global stylesheet detected/,
    );
  });
  await fixture(
    { next: "16" },
    {
      "src/app/layout.tsx":
        'import "./main.css";\nimport "@/styles/other.css";',
      "src/app/main.css": "body {}",
    },
    async (project, read) => {
      const plan = await planStylesheet(project);
      assert.match(plan.message, /Unresolved global CSS imports/);
      assert.equal(plan.target, undefined);
      assert.equal(await read("src/app/main.css"), "body {}");
    },
  );
});

test("recognizes existing direct and transitive imports without adding duplicates", async () => {
  await fixture(
    {},
    {
      "src/main.tsx":
        'import "./components/ui/styles/globals.css";\nimport "./main.css";',
      "src/main.css": "body {}",
    },
    async (project) => {
      assert.match((await planStylesheet(project)).message, /already imported/);
    },
  );
  await fixture(
    {},
    {
      "src/main.tsx": 'import "./main.css";',
      "src/main.css": '@import "./base.css";',
      "src/base.css": "@import url(components/ui/styles/globals.css);",
    },
    async (project, read) => {
      const plan = await planStylesheet(project);
      assert.equal(plan.target, undefined);
      await applyStylesheet(project, plan);
      assert.equal(await read("src/main.css"), '@import "./base.css";');
    },
  );
});

test("CLI init writes the selected stylesheet and persists it across runs", async () => {
  execFileSync(process.execPath, [generator], { stdio: "pipe" });
  await fixture({}, { "src/custom.css": "body {}" }, async (project, read) => {
    const run = (...args) =>
      execFileSync(process.execPath, [cli, ...args], {
        cwd: project.root,
        stdio: "pipe",
      });
    assert.throws(() => run("init", "--css", "../bad.css"));
    run("init", "--css", "src/custom.css");
    const original = await read("src/custom.css");
    assert.match(original, /^@import/);
    run("init");
    assert.equal(await read("src/custom.css"), original);
    assert.equal(
      JSON.parse(await read("softsurface.json")).globalCss,
      "src/custom.css",
    );
    await writeFile(path.join(project.root, "src/other.css"), "body {}");
    assert.throws(() => run("init", "--css", "src/other.css"));
    assert.equal(await read("src/other.css"), "body {}");
  });
});
