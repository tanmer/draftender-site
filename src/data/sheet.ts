import type { Lang, PageKey } from "./site";

export interface SheetFileCell {
  num: string;
  tag: string;
  title: string;
  desc: string;
}

export interface SheetSpecTable {
  title: string;
  tag: string;
  columns: [string, string];
  rows: [string, string][];
}

export interface SheetCopy {
  formMeta: string[];
  notes: { label: string; value: string }[];
  register: {
    title: string;
    tag: string;
    columns: [string, string, string, string];
    footLeft: string;
    footRight: string;
  };
  seal: { label: string; title: string; sub: string };
  fileflow: SheetFileCell[];
  pageMeta: Record<Exclude<PageKey, "home">, { form: string; cells: [string, string] }>;
  aside: {
    product: SheetSpecTable;
    glossary: SheetSpecTable;
    faq: SheetSpecTable;
    about: SheetSpecTable;
    contact: SheetSpecTable;
    legal: SheetSpecTable;
  };
  drawer: {
    ctaPrimary: string;
    statusAvailable: string;
    tagForm: string;
    sampleTag: string;
  };
}

const zh: SheetCopy = {
  formMeta: [
    "FORM 00 · TENDER RESPONSE WORKSPACE",
    "中文主线 / 默认语言",
    "购买 / 报价：MAILTO:HELLO@DRAFTENDER.COM",
    "STATUS: AVAILABLE",
  ],
  notes: [
    { label: "标的：", value: "一份招标文件" },
    { label: "部署：", value: "私有化部署 · 数据不出外网" },
    { label: "路径：", value: "读 → 评 → 写 → 审 → 交" },
    { label: "产物：", value: "要求清单 / 响应大纲 / 定稿 Word / PDF" },
  ],
  register: {
    title: "七阶段登记表",
    tag: "FORM 07 · 示例数据",
    columns: ["NO.", "阶段 / STAGE", "最小可确认产出", "动词"],
    footLeft: "流程示意 · 七阶段持续迭代中（in active development）",
    footRight: "DRAFTENDER / TENDER RESPONSE",
  },
  seal: {
    label: "购买 / PURCHASE",
    title: "联系我们购买 · 获取报价 · 开通咨询",
    sub: "邮箱：hello@draftender.com（当前主要联系渠道）",
  },
  fileflow: [
    {
      num: "01 / 输入",
      tag: "PDF · 186 P",
      title: "招标文件",
      desc: "条款 3.2.1–3.2.5 · 资格、评分、格式与截标时间",
    },
    {
      num: "02 / 拆解",
      tag: "42 条",
      title: "要求清单",
      desc: "每条挂原文：§3.2.2 · P42，可逐项判断能否满足",
    },
    {
      num: "03 / 结构",
      tag: "分册 → 章",
      title: "响应大纲",
      desc: "必答项、评标因素与章节、格式文件建立覆盖",
    },
    {
      num: "04 / 写作",
      tag: "内容块",
      title: "标书编制",
      desc: "撰写者、置信度、完整度、来源；AI 先行、人确认",
    },
    {
      num: "05 / 交付",
      tag: "Word / PDF",
      title: "定稿交付",
      desc: "按招标顺序组装、回填索引、归档与签章位置清单",
    },
  ],
  pageMeta: {
    product: { form: "FORM 01 · PRODUCT", cells: ["私有化部署 · 七阶段人机协同", "产品与工作方式"] },
    glossary: { form: "FORM 02 · GLOSSARY", cells: ["15 条术语", "主词 tender"] },
    faq: { form: "FORM 03 · FAQ", cells: ["13 个常见问题", "与 FAQPage JSON-LD 同源"] },
    about: { form: "FORM 04 · ABOUT", cells: ["私有化部署 · 名字由来", "draft + tender 共用字母 t"] },
    contact: { form: "FORM 05 · CONTACT", cells: ["购买 / 报价 / 开通", "邮箱主渠道"] },
    legal: { form: "FORM 06 · LEGAL", cells: ["隐私政策 + 使用条款", "最近更新 2026-12-20"] },
    "style-tile": { form: "FORM 07 · STYLE TILE", cells: ["品牌视觉与界面规范", "色彩 / 字体 / 控件 / 图标"] },
    "solution-ai-bid-writing": { form: "FORM S1 · SOLUTION 01", cells: ["AI 写标书", "招标解读 → 分章起草 → 定稿"] },
    "solution-private-deployment": { form: "FORM S2 · SOLUTION 02", cells: ["私有化部署标书方案", "数据不出外网"] },
    "solution-pre-bid-assessment": { form: "FORM S3 · SOLUTION 03", cells: ["投前评估与投标工作流", "先判断能不能投"] },
    share: { form: "FORM S4 · SHARE KIT", cells: ["分享素材中心", "6 张朋友圈卡片 · 非索引页"] },
  },
  aside: {
    product: {
      title: "产品规格摘要",
      tag: "SPEC 01",
      columns: ["项目", "内容"],
      rows: [
        ["产品定位", "私有化部署的 AI 招投标响应工作台"],
        ["部署方式", "企业自有服务器 / 内网 · 数据不出外网"],
        ["核心对象", "招标原文 / 要求清单 / 响应大纲 / 内容块"],
        ["工作方式", "七阶段人机协同 · AI 先行 · 人确认后生效"],
        ["可核产出", "要求清单 / 大纲 / 定稿 Word / PDF / 签章位置清单"],
        ["状态", "已正式发布 · 现已可用"],
      ],
    },
    glossary: {
      title: "术语表规格",
      tag: "SPEC 02 · 15 条",
      columns: ["项目", "内容"],
      rows: [
        ["词条数", "15 条术语"],
        ["主词", "tender（招标 / 投标）"],
        ["同义词", "RFP / RFQ / bid / proposal（仅在 FAQ 与术语表说明）"],
        ["术语来源", "Draftender 产品用语"],
      ],
    },
    faq: {
      title: "FAQ 摘要",
      tag: "SPEC 03 · 13 问",
      columns: ["项目", "内容"],
      rows: [
        ["首个问题", "Draftender 现在可以使用吗？ → 可以，已正式发布、现已可用"],
        ["问题数", "13 个常见问题"],
        ["购买方式", "邮箱 hello@draftender.com 联系购买 / 报价 / 开通"],
        ["结构化数据", "FAQPage JSON-LD 与页面可见内容一致"],
      ],
    },
    about: {
      title: "品牌与运营登记",
      tag: "SPEC 04",
      columns: ["项目", "内容"],
      rows: [
        ["品牌名", "Draftender™"],
        ["名字由来", "draft + tender，共用字母 t"],
        ["固定副标题", "Draftender — AI 招投标响应工作台"],
        ["部署方式", "私有化部署 · 数据不出外网"],
        ["运营主体", "{operator}"],
        ["状态", "已正式发布 · 现已可用"],
      ],
    },
    contact: {
      title: "购买与联系登记",
      tag: "SPEC 05",
      columns: ["项目", "内容"],
      rows: [
        ["购买 / 报价 / 开通 / 私有化部署", "通过邮箱、企业微信或联系电话联系我们"],
        ["邮箱", "hello@draftender.com"],
        ["站内表单", "无（不做表单 / newsletter）"],
        ["状态", "已正式发布 · 现已可用"],
      ],
    },
    legal: {
      title: "法律文件登记",
      tag: "SPEC 06",
      columns: ["项目", "内容"],
      rows: [
        ["最近更新", "2026 年 12 月 20 日"],
        ["隐私控制者", "{operator}"],
        ["保留期", "12 个月"],
        ["Cookie / 统计", "无"],
      ],
    },
  },
  drawer: {
    ctaPrimary: "联系我们购买",
    statusAvailable: "已正式发布 · 现已可用",
    tagForm: "表单 / FORM",
    sampleTag: "示例数据",
  },
};

const en: SheetCopy = {
  formMeta: [
    "FORM 00 · TENDER RESPONSE WORKSPACE",
    "English mirror · /en/",
    "Purchase / quotes: MAILTO:HELLO@DRAFTENDER.COM",
    "STATUS: AVAILABLE",
  ],
  notes: [
    { label: "Scope:", value: "one tender document" },
    { label: "Deployment:", value: "On-premise · data never leaves your network" },
    { label: "Path:", value: "Read → Assess → Draft → Review → Deliver" },
    { label: "Outputs:", value: "requirement list / response outline / final Word / PDF" },
  ],
  register: {
    title: "Seven-stage register",
    tag: "FORM 07 · SAMPLE DATA",
    columns: ["NO.", "STAGE", "CONFIRMABLE OUTPUT", "VERB"],
    footLeft: "Workflow illustration · Seven-stage workflow in active development",
    footRight: "DRAFTENDER / TENDER RESPONSE",
  },
  seal: {
    label: "PURCHASE",
    title: "Email the team · Request a quote · Get started",
    sub: "Email: hello@draftender.com (primary contact channel)",
  },
  fileflow: [
    {
      num: "01 / Input",
      tag: "PDF · 186 P",
      title: "Tender document",
      desc: "Clauses 3.2.1–3.2.5 · eligibility, scoring, formats, deadline",
    },
    {
      num: "02 / Extract",
      tag: "42 items",
      title: "Requirement list",
      desc: "Each item links to the source: §3.2.2 · P42 and is assessed item by item",
    },
    {
      num: "03 / Structure",
      tag: "Volumes → chapters",
      title: "Response outline",
      desc: "Mandatory items, evaluation factors, chapters, and format documents mapped",
    },
    {
      num: "04 / Draft",
      tag: "Content blocks",
      title: "Bid drafting",
      desc: "Author, confidence, completeness, sources; AI drafts, people confirm",
    },
    {
      num: "05 / Deliver",
      tag: "Word / PDF",
      title: "Final assembly",
      desc: "Assemble in tender order, backfill indexes, archive, signature checklist",
    },
  ],
  pageMeta: {
    product: { form: "FORM 01 · PRODUCT", cells: ["On-premise · Seven stages", "Product and workflow"] },
    glossary: { form: "FORM 02 · GLOSSARY", cells: ["15 terms", "Primary term: tender"] },
    faq: { form: "FORM 03 · FAQ", cells: ["13 questions", "Matches FAQPage JSON-LD"] },
    about: { form: "FORM 04 · ABOUT", cells: ["On-premise · Name origin", "draft + tender, sharing one t"] },
    contact: { form: "FORM 05 · CONTACT", cells: ["Purchase / quotes / getting started", "Email is primary"] },
    legal: { form: "FORM 06 · LEGAL", cells: ["Privacy Policy + Terms of Use", "Last updated 2026-12-20"] },
    "style-tile": { form: "FORM 07 · STYLE TILE", cells: ["Brand & UI guidelines", "Color / type / controls / icons"] },
    "solution-ai-bid-writing": { form: "FORM S1 · SOLUTION 01", cells: ["AI bid writing", "Tender analysis → drafting → final bid"] },
    "solution-private-deployment": { form: "FORM S2 · SOLUTION 02", cells: ["Private deployment", "Data never leaves your network"] },
    "solution-pre-bid-assessment": { form: "FORM S3 · SOLUTION 03", cells: ["Pre-bid assessment & workflow", "Decide whether to bid first"] },
    share: { form: "FORM S4 · SHARE KIT", cells: ["Share card kit", "Six social cards · non-indexed page"] },
  },
  aside: {
    product: {
      title: "Product spec summary",
      tag: "SPEC 01",
      columns: ["Field", "Detail"],
      rows: [
        ["Positioning", "On-premise AI tender-response workspace"],
        ["Deployment", "Your own servers / intranet · data never leaves your network"],
        ["Core objects", "Tender text / requirement list / response outline / content blocks"],
        ["Way of working", "Seven stages, human in the loop · AI drafts first · people confirm"],
        ["Outputs", "Requirement list / outline / final Word / PDF / signature location checklist"],
        ["Status", "Officially launched · Now available"],
      ],
    },
    glossary: {
      title: "Glossary spec",
      tag: "SPEC 02 · 15 terms",
      columns: ["Field", "Detail"],
      rows: [
        ["Entries", "15 defined terms"],
        ["Primary term", "tender"],
        ["Synonyms", "RFP / RFQ / bid / proposal (listed in FAQ and glossary only)"],
        ["Basis", "Draftender product language"],
      ],
    },
    faq: {
      title: "FAQ summary",
      tag: "SPEC 03 · 13 questions",
      columns: ["Field", "Detail"],
      rows: [
        ["First question", "Is Draftender available now? → Yes, officially launched and now available"],
        ["Questions", "13 frequently asked questions"],
        ["Purchase", "Email hello@draftender.com to purchase, request a quote, or get started"],
        ["Structured data", "FAQPage JSON-LD matches visible page content"],
      ],
    },
    about: {
      title: "Brand and operator register",
      tag: "SPEC 04",
      columns: ["Field", "Detail"],
      rows: [
        ["Brand", "Draftender™"],
        ["Name origin", "draft + tender, sharing one t"],
        ["Fixed subtitle", "Draftender — AI tender-response workspace"],
        ["Deployment", "On-premise / private deployment · data never leaves your network"],
        ["Operator", "{operator}"],
        ["Status", "Officially launched · Now available"],
      ],
    },
    contact: {
      title: "Purchase and contact register",
      tag: "SPEC 05",
      columns: ["Field", "Detail"],
      rows: [
        ["Purchase / quotes / getting started / on-premise", "Contact us by email, WeChat Work, or phone"],
        ["Email", "hello@draftender.com"],
        ["Site forms", "None (no forms or newsletter)"],
        ["Status", "Officially launched · Now available"],
      ],
    },
    legal: {
      title: "Legal document register",
      tag: "SPEC 06",
      columns: ["Field", "Detail"],
      rows: [
        ["Last updated", "December 20, 2026"],
        ["Data controller", "{operator}"],
        ["Retention", "12 months"],
        ["Cookies / analytics", "None"],
      ],
    },
  },
  drawer: {
    ctaPrimary: "Email the team",
    statusAvailable: "Officially launched · Now available",
    tagForm: "FORM",
    sampleTag: "Sample data",
  },
};

export const sheet: Record<Lang, SheetCopy> = { zh, en };
