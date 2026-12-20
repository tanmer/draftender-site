import type { APIRoute } from "astro";
import { buildHomeMarkdown } from "../../lib/markdown";

export const GET: APIRoute = () => {
  return new Response(buildHomeMarkdown("en"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
