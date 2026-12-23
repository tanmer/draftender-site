import {
  site,
  pathFor,
  urlFor,
  pageKeys,
  llmsPathFor,
  markdownPathFor,
  otherLang,
} from "../data/site";
import type { Lang } from "../data/site";
import { getContent, stripHtml } from "./content";

export function buildHomeMarkdown(lang: Lang): string {
  const c = getContent(lang);
  const lines: string[] = [];
  const homeUrl = urlFor(lang, "home");
  const isZh = lang === "zh";

  lines.push(`# Draftender — ${c.brand.subtitle}`, "");
  lines.push(`> ${c.brand.statusLine}`, "");
  lines.push(`> ${c.home.origin.exact}`, "");
  lines.push(`> ${isZh ? "中文版" : "English version"}: ${homeUrl} · ${isZh ? "完整文档索引" : "Full document index"}: ${site.url}${llmsPathFor(lang)}`, "");
  lines.push(`## ${isZh ? "一句话定义" : "Definition"}`, "");
  lines.push(`**${stripHtml(c.home.hero.titleHtml.replace(/<br\s*\/?>/gi, isZh ? "" : " "))}**`, "");
  lines.push(stripHtml(c.home.hero.leadHtml), "");
  lines.push(`## ${isZh ? "私有化部署" : "On-premise deployment"}`, "");
  lines.push(
    isZh
      ? "Draftender 采用私有化部署，部署在企业自己的服务器或内网环境，数据不出外网，企业核心资料留在自己手里。写标书阶段涉及的资质、财务、人员、业绩、报价、合同等敏感资料无需上传到我们这里。"
      : "Draftender is deployed privately on-premise in your own environment or intranet, so your data never leaves your network and core company data stays in your hands. Sensitive eligibility, financial, personnel, track-record, pricing, and contract information used during bid writing does not need to be uploaded to us.",
    "",
  );
  lines.push(`## ${isZh ? "为什么做 Draftender：六个卡点" : "Why Draftender: six bottlenecks"}`, "");
  lines.push(c.home.pains.intro, "");
  c.home.pains.items.forEach((item, index) => {
    lines.push(`${index + 1}. **${item.title}**：${item.body}`);
  });
  lines.push("");
  lines.push(`## ${isZh ? "产品：七阶段人机协同" : "Product: seven stages, human in the loop"}`, "");
  lines.push(c.product.workflow.intro, "");
  lines.push(
    isZh ? "| 阶段 | 名称 | 做什么 | 产出 |" : "| Stage | Name | What happens | Output |",
    "|---|---|---|---|",
  );
  c.product.workflow.stages.forEach((stage) => {
    lines.push(`| ${stage.num} ${stage.phase} | ${stage.name} | ${stage.summary} | ${stage.output} |`);
  });
  lines.push("");
  lines.push(`> ${c.product.workflow.note}`, "");
  lines.push(`## ${isZh ? "产品原则" : "Product principles"}`, "");
  c.home.principles.items.forEach((item) => {
    lines.push(`${item.num}. **${item.title}**：${item.body}`);
  });
  lines.push("");
  lines.push(`## ${isZh ? "适用角色" : "Who it's for"}`, "");
  c.product.roles.items.forEach((item) => {
    lines.push(`- **${item.title}**：${item.body}`);
  });
  lines.push("");
  lines.push(`## ${isZh ? "名字由来" : "Name origin"}`, "");
  lines.push(c.home.origin.local, "");
  lines.push(`> ${c.home.origin.exact}`, "");
  lines.push(c.home.origin.body, "");
  lines.push(`## ${isZh ? "常见问题" : "FAQ"}`, "");
  c.faq.items.forEach((item) => {
    lines.push(`### ${item.q}`, "", item.a, "");
  });
  lines.push(`## ${isZh ? "页面索引" : "Pages"}`, "");
  pageKeys.forEach((key) => {
    const meta = c.meta[key];
    lines.push(`- [${meta.title}](${urlFor(lang, key)}): ${meta.description}`);
  });
  lines.push(`- [${isZh ? "中文首页 Markdown" : "English home Markdown"}](${site.url}${markdownPathFor(lang)})`);
  lines.push(`- [llms.txt](${site.url}${llmsPathFor(lang)})`);
  lines.push(`- [${isZh ? "另一语言首页 Markdown" : "Other language home Markdown"}](${site.url}${markdownPathFor(otherLang(lang))})`);
  lines.push("");
  lines.push(`## ${isZh ? "联系与购买" : "Contact and purchase"}`, "");
  lines.push(`- ${c.brand.statusLine}`);
  lines.push(`- ${isZh ? "联系邮箱" : "Email"}: ${site.contact.email}`);
  lines.push(`- ${isZh ? "联系我们购买" : "Contact us to purchase"}: ${urlFor(lang, "contact")}`);
  lines.push(`- ${isZh ? "法律与隐私" : "Legal"}: ${urlFor(lang, "legal")}`);
  lines.push("");
  lines.push(
    `> ${isZh ? "站点路径" : "Paths"}: ${isZh ? "中文默认，英文镜像位于 /en/" : "English mirror under /en/; Chinese default at /"}`,
    "",
  );

  return lines.join("\n");
}

export function buildLlmsTxt(lang: Lang): string {
  const c = getContent(lang);
  const lines: string[] = [];
  const isZh = lang === "zh";

  lines.push("# Draftender", "");
  lines.push(`> ${c.brand.statusLine}`, "");
  lines.push(`> Draftender — AI tender-response workspace · Draftender — AI 招投标响应工作台`, "");
  lines.push(`> ${c.home.origin.exact}`, "");
  lines.push(`## ${isZh ? "状态" : "Status"}`, "");
  lines.push(`- ${c.brand.statusLine}`);
  lines.push(
    isZh
      ? "- Draftender 已正式发布、现已可用；购买、获取报价与开通咨询请发送邮件至 hello@draftender.com。"
      : "- Draftender is officially launched and now available. For purchase, quotes, or getting started, email hello@draftender.com.",
  );
  lines.push(
    isZh
      ? "- 七阶段工作流与相关能力在持续迭代中（in active development）；只描述手册可核的能力，不承诺中标结果。"
      : "- The seven-stage workflow and related capabilities are in active development; describe only verified capabilities and do not promise bid outcomes.",
  );
  lines.push("");
  lines.push(`## ${isZh ? "一句话定义" : "Definition"}`, "");
  lines.push(`**${stripHtml(c.home.hero.titleHtml.replace(/<br\s*\/?>/gi, isZh ? "" : " "))}**`, "");
  lines.push(stripHtml(c.home.hero.leadHtml), "");
  lines.push(`## ${isZh ? "产品事实" : "Product facts"}`, "");
  lines.push(
    isZh
      ? "- 产品：AI 招投标响应工作台（AI tender-response workspace），把一份招标文件推进为可提交的投标书。"
      : "- Product: AI tender-response workspace that turns a tender document into a submission-ready bid.",
  );
  lines.push(
    isZh
      ? "- 部署方式：私有化部署（on-premise），部署在企业自己的服务器或内网环境，数据不出外网；写标书阶段涉及的资质、财务、人员、业绩、报价、合同等企业核心资料留在企业自己手里。"
      : "- Deployment: on-premise / private deployment in your own environment or intranet — your data never leaves your network; sensitive eligibility, financial, personnel, track-record, pricing, and contract data stays in your own environment.",
  );
  lines.push(
    isZh
      ? "- 七阶段：项目建档 → 投前评估 → 招标解读 → 响应大纲 → 标书编制 → 内部评审 → 定稿交付；概括为读 → 评 → 写 → 审 → 交。"
      : "- Seven stages: project intake → pre-bid assessment → tender interpretation → response outline → bid drafting → internal review → final assembly and delivery (read → assess → draft → review → deliver).",
  );
  lines.push(
    isZh
      ? "- 人机协同：AI 先行产出建议或草稿，人审核采纳后才进入正式内容；AI 不静默覆盖人改过的内容。"
      : "- Human in the loop: AI drafts suggestions or content first; nothing becomes official until a person reviews and adopts it. AI does not silently overwrite human edits.",
  );
  lines.push(
    isZh
      ? "- 可溯源：关键事实能点回招标原文、知识点或资料文件；无来源的 AI 事实最高按 40% 置信度处理，并在评审中列为问题。"
      : "- Traceable: key facts point back to the tender text, knowledge items, or source files; AI facts without a source are capped at 40% confidence and flagged in review.",
  );
  lines.push(
    isZh
      ? "- 原则：问题只提示、不替人决策；阶段推进、定稿生成与导出不做内容硬门禁；不提供自动投标、电子印章、法律意见或报价测算。"
      : "- Principles: issues are flagged, never decided for people; stage progression, final generation, and export are not hard-blocked by content checks. No automated bid submission, electronic seals, legal advice, or pricing calculations.",
  );
  lines.push(
    isZh
      ? "- 主词使用 tender；RFP / RFQ / bid / proposal 仅在 FAQ 与 Glossary 作同义说明。"
      : "- Primary term: tender. RFP / RFQ / bid / proposal appear only as related synonyms in the FAQ and Glossary.",
  );
  lines.push(
    isZh
      ? "- 名称与副标题：Draftender™；固定副标题「Draftender — AI tender-response workspace」/「Draftender — AI 招投标响应工作台」。"
      : "- Name and subtitle: Draftender™; fixed subtitle “Draftender — AI tender-response workspace” (Chinese: “Draftender — AI 招投标响应工作台”).",
  );
  lines.push("");
  lines.push(`## ${isZh ? "名字由来" : "Name origin"}`, "");
  lines.push(`- ${c.home.origin.exact}`);
  lines.push(`- ${c.home.origin.local}`);
  lines.push("");
  lines.push(`## ${isZh ? "联系与购买" : "Contact and purchase"}`, "");
  lines.push(`- ${isZh ? "邮箱" : "Email"}: ${site.contact.email} (mailto:${site.contact.email})`);
  lines.push(`- ${isZh ? "联系我们" : "Contact"}: ${urlFor(lang, "contact")}`);
  lines.push(`- ${isZh ? "购买与咨询" : "Purchase"}: ${isZh ? "联系我们购买 / 获取报价 / 咨询开通 / 了解私有化部署；官网不列固定价格数字，不做表单。" : "Email the team to purchase, request a quote, ask about getting started, or discuss on-premise deployment; no fixed price figures and no forms on the site."}`);
  lines.push("");
  lines.push(`## ${isZh ? "页面索引" : "Page index"}`, "");
  pageKeys.forEach((key) => {
    lines.push(`- [${c.meta[key].title}](${urlFor(lang, key)}): ${c.meta[key].description}`);
  });
  lines.push("");
  lines.push(`## ${isZh ? "机器可读文件" : "Machine-readable files"}`, "");
  lines.push(`- [${isZh ? "中文首页 Markdown" : "Chinese home Markdown"}](${site.url}/index.md)`);
  lines.push(`- [${isZh ? "英文首页 Markdown" : "English home Markdown"}](${site.url}/en/index.md)`);
  lines.push(`- [${isZh ? "中文 llms.txt" : "Chinese llms.txt"}](${site.url}/llms.txt)`);
  lines.push(`- [${isZh ? "英文 llms.txt" : "English llms.txt"}](${site.url}/en/llms.txt)`);
  lines.push(`- [robots.txt](${site.url}/robots.txt)`);
  lines.push(`- [sitemap.xml](${site.url}/sitemap.xml)`);
  lines.push("");
  lines.push(`## ${isZh ? "更新策略" : "Update policy"}`, "");
  lines.push(
    isZh
      ? "产品状态、联系信息或页面内容变化时同步更新本文件、index.md 与对应 HTML；不要写入未核实的功能、客户、价格数字或发布日期。"
      : "When product status, contact details, or page content changes, update this file, index.md, and the matching HTML together. Do not add unverified features, customers, price figures, or release dates.",
    "",
  );
  lines.push(`${isZh ? "最后更新" : "Last updated"}: 2026-12-23`, "");

  return lines.join("\n");
}

export function getRouteEntries() {
  const entries: { lang: Lang; key: (typeof pageKeys)[number]; path: string }[] = [];
  for (const lang of ["zh", "en"] as Lang[]) {
    for (const key of pageKeys) {
      entries.push({ lang, key, path: pathFor(lang, key) });
    }
  }
  return entries;
}
