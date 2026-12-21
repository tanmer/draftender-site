export type Lang = "zh" | "en";
export type PageKey =
  | "home"
  | "product"
  | "glossary"
  | "faq"
  | "about"
  | "contact"
  | "legal"
  | "style-tile"
  | "solution-ai-bid-writing"
  | "solution-private-deployment"
  | "solution-pre-bid-assessment"
  | "share";

export const site = {
  name: "Draftender",
  url: "https://draftender.com",
  contact: {
    email: "hello@draftender.com",
    companyName: "成都探码科技有限公司",
    wechatQr: "/wechat-contact.png",
    phoneSvg: "/contact-phone.svg",
  },
};

export const routes: Record<PageKey, Record<Lang, string>> = {
  home: { zh: "", en: "en/" },
  product: { zh: "product/", en: "en/product/" },
  glossary: { zh: "glossary/", en: "en/glossary/" },
  faq: { zh: "faq/", en: "en/faq/" },
  about: { zh: "about/", en: "en/about/" },
  contact: { zh: "contact/", en: "en/contact/" },
  legal: { zh: "legal/", en: "en/legal/" },
  "style-tile": { zh: "style-tile/", en: "en/style-tile/" },
  "solution-ai-bid-writing": { zh: "solutions/ai-bid-writing/", en: "en/solutions/ai-bid-writing/" },
  "solution-private-deployment": { zh: "solutions/private-deployment/", en: "en/solutions/private-deployment/" },
  "solution-pre-bid-assessment": { zh: "solutions/pre-bid-assessment/", en: "en/solutions/pre-bid-assessment/" },
  share: { zh: "share/", en: "en/share/" },
};

export const pageKeys: PageKey[] = [
  "home",
  "product",
  "solution-ai-bid-writing",
  "solution-private-deployment",
  "solution-pre-bid-assessment",
  "glossary",
  "faq",
  "about",
  "contact",
  "legal",
  "style-tile",
];

export function pathFor(lang: Lang, key: PageKey): string {
  const rel = routes[key][lang];
  return rel === "" ? "/" : `/${rel}`;
}

export function urlFor(lang: Lang, key: PageKey): string {
  const path = pathFor(lang, key);
  return path === "/" ? `${site.url}/` : `${site.url}${path}`;
}

export function otherLang(lang: Lang): Lang {
  return lang === "zh" ? "en" : "zh";
}

export function llmsPathFor(lang: Lang): string {
  return lang === "zh" ? "/llms.txt" : "/en/llms.txt";
}

export function markdownPathFor(lang: Lang): string {
  return lang === "zh" ? "/index.md" : "/en/index.md";
}

export function canonicalUrl(path: string): string {
  if (path === "/") return `${site.url}/`;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${site.url}${clean}`;
}
