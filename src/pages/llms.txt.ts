import type { APIRoute } from "astro";
import { buildLlmsTxt } from "../lib/markdown";

export const GET: APIRoute = () => {
  return new Response(buildLlmsTxt("zh"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
