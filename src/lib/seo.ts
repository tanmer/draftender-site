import { site, urlFor } from "../data/site";
import type { Lang, PageKey } from "../data/site";
import { getContent } from "./content";
import { isSolutionKey, solutions } from "../data/solutions";

export function buildJsonLd(lang: Lang, key: PageKey) {
  const content = getContent(lang);
  const pageUrl = urlFor(lang, key);
  const meta = content.meta[key];
  const orgId = `${site.url}/#organization`;
  const websiteId = `${site.url}/#website`;
  const appId = `${site.url}/#app`;

  const stageNames = content.product.workflow.stages.map((stage) => stage.name);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": orgId,
      name: "Draftender",
      ...(site.contact.companyName ? { legalName: site.contact.companyName } : {}),
      url: `${site.url}/`,
      logo: `${site.url}/favicon.svg`,
      email: site.contact.email,
      description:
        lang === "zh"
          ? `Draftender — ${content.brand.subtitle}，私有化部署，数据不出外网`
          : `Draftender — ${content.brand.subtitle}, on-premise deployment — your data never leaves your network`,
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: site.contact.email,
          availableLanguage: ["zh-CN", "en"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${site.url}/`,
      name: "Draftender",
      inLanguage: ["zh-CN", "en"],
      publisher: { "@id": orgId },
      about: { "@id": appId },
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: content.htmlLang,
      isPartOf: { "@id": websiteId },
      about: { "@id": appId },
      publisher: { "@id": orgId },
    },
    {
      "@type": "SoftwareApplication",
      "@id": appId,
      name: "Draftender",
      alternateName: content.brand.subtitle,
      description: content.meta.home.description,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Tender response workspace",
      operatingSystem: "Web",
      url: `${site.url}/`,
      inLanguage: content.htmlLang,
      publisher: { "@id": orgId },
      featureList: [
        lang === "zh"
          ? "私有化部署 · 数据不出外网 · 部署在企业自有服务器 / 内网"
          : "On-premise / private deployment · data never leaves your network · deployed in your own environment or intranet",
        ...stageNames.map((name) => `${content.product.workflow.kicker}: ${name}`),
      ],
    },
  ];

  if (key === "faq") {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: content.htmlLang,
      isPartOf: { "@id": websiteId },
      mainEntity: content.faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    });
  }

  if (isSolutionKey(key)) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      url: pageUrl,
      name: solutions[lang][key].faqsTitle,
      description: meta.description,
      inLanguage: content.htmlLang,
      isPartOf: { "@id": websiteId },
      mainEntity: solutions[lang][key].faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    });
  }

  if (key === "glossary") {
    graph.push({
      "@type": "DefinedTermSet",
      "@id": `${pageUrl}#glossary`,
      url: pageUrl,
      name: content.glossary.hero.title,
      description: content.meta.glossary.description,
      inLanguage: content.htmlLang,
      hasDefinedTerm: content.glossary.terms.map((term) => ({
        "@type": "DefinedTerm",
        name: term.term,
        description: term.definition,
        inDefinedTermSet: `${pageUrl}#glossary`,
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
