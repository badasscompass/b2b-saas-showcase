/** Build-time rendering: turns each page into complete HTML. Used by scripts/prerender.mjs. */
import { Writable } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { llmsTxt, pageSeo, pageUrl, socialImage, structuredData } from "./content/seo";
import { site } from "./content/site";

export const paths = Object.keys(pageSeo);
export { llmsTxt };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export const head = (path: string) => {
  const { title, description, type } = pageSeo[path];
  const url = pageUrl(path);
  const image = socialImage(path);
  const meta = (key: "name" | "property", name: string, content: string) => `<meta ${key}="${name}" content="${esc(content)}" />`;
  return [
    `<title>${esc(title)}</title>`,
    meta("name", "description", description),
    `<link rel="canonical" href="${url}" />`,
    meta("property", "og:type", type),
    meta("property", "og:site_name", `${site.name} · ${site.practice}`),
    meta("property", "og:locale", "en_GB"),
    meta("property", "og:url", url),
    meta("property", "og:title", title),
    meta("property", "og:description", description),
    meta("property", "og:image", image),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", title),
    meta("name", "twitter:description", description),
    meta("name", "twitter:image", image),
    `<script type="application/ld+json" id="ld-json-page">${JSON.stringify(structuredData(path)).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
};

export const render = (path: string) =>
  new Promise<string>((resolve, reject) => {
    let html = "";
    const sink = new Writable({
      write(chunk, _encoding, done) {
        html += chunk.toString();
        done();
      },
      final(done) {
        resolve(html);
        done();
      },
    });
    const { pipe } = renderToPipeableStream(
      <StaticRouter location={path}>
        <App />
      </StaticRouter>,
      // Wait for the lazily loaded page, and keep everything in reading order instead of streaming it in pieces.
      { onAllReady: () => pipe(sink), onError: reject, progressiveChunkSize: Infinity },
    );
  });

export const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${pageUrl(p)}</loc></url>`).join("\n")}
</urlset>
`;
