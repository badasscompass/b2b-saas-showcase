/**
 * Runs after `vite build`: writes complete HTML for every page, plus sitemap.xml and llms.txt.
 * Search engines and AI assistants that don't run JavaScript can then read the whole site.
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const { paths, head, render, llmsTxt, sitemap } = await import(pathToFileURL(join(root, "dist-ssr/entry-server.js")).href);

const template = await readFile(join(dist, "index.html"), "utf8");
const HEAD = /<!--seo-->[\s\S]*<!--\/seo-->/;
const ROOT = '<div id="root"></div>';
if (!HEAD.test(template) || !template.includes(ROOT)) throw new Error("index.html is missing the seo markers or the root element");

for (const path of paths) {
  const body = await render(path);
  if ((body.match(/<h1[\s>]/g) ?? []).length !== 1) throw new Error(`${path}: expected exactly one h1 in the rendered page`);
  const html = template.replace(HEAD, () => head(path)).replace(ROOT, () => `<div id="root">${body}</div>`);
  const file = join(dist, path, "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log(`prerendered ${path} (${Math.round(html.length / 1024)} kB)`);
}
await writeFile(join(dist, "sitemap.xml"), sitemap());
await writeFile(join(dist, "llms.txt"), llmsTxt());
await rm(join(root, "dist-ssr"), { recursive: true });
