import type { APIRoute } from "astro";
import { site } from "../data/site";

const aiAndSearchBots = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bytespider",
  "CCBot",
  "Googlebot",
  "Bingbot",
  "Baiduspider",
  "DuckDuckBot",
  "YandexBot",
];

export const GET: APIRoute = () => {
  const lines: string[] = ["User-agent: *", "Allow: /", ""];
  for (const bot of aiAndSearchBots) {
    lines.push(`User-agent: ${bot}`, "Allow: /", "");
  }
  lines.push(`Sitemap: ${site.url}/sitemap.xml`, "");
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
