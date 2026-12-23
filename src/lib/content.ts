import { contentZh } from "../data/content.zh";
import { contentEn } from "../data/content.en";
import type { Lang } from "../data/site";
import type { SiteContent } from "../data/types";

export function getContent(lang: Lang): SiteContent {
  return lang === "zh" ? contentZh : contentEn;
}

export function stripHtml(input: string): string {
  return input
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
