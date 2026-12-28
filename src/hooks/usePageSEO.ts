import { useEffect } from "react";
import { pageSeo, pageUrl, socialImage, structuredData } from "@/content/seo";

const set = (selector: string, attribute: string, value: string) => document.head.querySelector(selector)?.setAttribute(attribute, value);

/**
 * Keeps the page's title, description and structured data right when a visitor moves between pages.
 * The first page already arrives with them in its HTML (see scripts/prerender.mjs).
 */
export const usePageSEO = (path: string) => {
  useEffect(() => {
    const { title, description, type } = pageSeo[path];
    const url = pageUrl(path);
    const image = socialImage(path);
    document.title = title;
    set('meta[name="description"]', "content", description);
    set('link[rel="canonical"]', "href", url);
    set('meta[property="og:type"]', "content", type);
    set('meta[property="og:url"]', "content", url);
    set('meta[property="og:title"]', "content", title);
    set('meta[property="og:description"]', "content", description);
    set('meta[property="og:image"]', "content", image);
    set('meta[name="twitter:title"]', "content", title);
    set('meta[name="twitter:description"]', "content", description);
    set('meta[name="twitter:image"]', "content", image);
    const data = document.getElementById("ld-json-page");
    if (data) data.textContent = JSON.stringify(structuredData(path));
  }, [path]);
};
