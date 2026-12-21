import type { APIRoute } from "astro";
import { pageKeys, urlFor } from "../data/site";
import type { Lang } from "../data/site";

const lastmod = "2026-12-21";

export const GET: APIRoute = () => {
  const rows: string[] = [];
  for (const lang of ["zh", "en"] as Lang[]) {
    for (const key of pageKeys) {
      const loc = urlFor(lang, key);
      const zhUrl = urlFor("zh", key);
      const enUrl = urlFor("en", key);
      rows.push(
        [
          "  <url>",
          `    <loc>${loc}</loc>`,
          `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${zhUrl}" />`,
          `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />`,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${zhUrl}" />`,
          `    <lastmod>${lastmod}</lastmod>`,
          "  </url>",
        ].join("\n"),
      );
    }
  }
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...rows,
    "</urlset>",
    "",
  ].join("\n");
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
