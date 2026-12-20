import type { Lang, PageKey } from "./site";

export interface IconText {
  icon: string;
  title: string;
  body: string;
}

export interface StageBrief {
  num: string;
  name: string;
  out: string;
}

export interface ProductStage {
  num: string;
  phase: string;
  name: string;
  summary: string;
  actions: string[];
  output: string;
}

export interface Term {
  id: string;
  term: string;
  alt?: string;
  definition: string;
}

export interface FaqItem {
  id: string;
  q: string;
  a: string;
}

export interface PrincipleItem {
  num: string;
  title: string;
  body: string;
}

export interface ScenarioItem {
  title: string;
  body: string;
  points: string[];
}

export interface CtaBlock {
  kicker: string;
  title: string;
  body: string;
  statusLine: string;
  primaryLabel: string;
  secondaryLabel: string;
}

export interface FooterLink {
  label: string;
  key?: PageKey;
  anchor?: string;
  href?: string;
  mailto?: boolean;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface LegalSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalBlock {
  id: string;
  title: string;
  intro?: string;
  sections: LegalSection[];
}

export interface SiteContent {
  lang: Lang;
  htmlLang: string;
  brand: {
    subtitle: string;
    statusLine: string;
    statusShort: string;
  };
  meta: Record<PageKey, { title: string; description: string }>;
  nav: { label: string; key: PageKey }[];
  ui: {
    skip: string;
    mainNavAria: string;
    langSwitchAria: string;
    langZh: string;
    langEn: string;
    headerCta: string;
    footerBlurb: string;
    footerColumns: FooterColumn[];
    footerCopyright: string;
    footerTrademarkNote: string;
    onThisPage: string;
    backHome: string;
    emailLabel: string;
    wechatLabel: string;
    phoneLabel: string;
    companyLabel: string;
  };
  home: {
    hero: {
      kicker: string;
      titleHtml: string;
      leadHtml: string;
      primaryLabel: string;
      secondaryLabel: string;
      meta: string[];
      statusLine: string;
      card: {
        title: string;
        verbs: { term: string; label: string; key: boolean }[];
        steps: StageBrief[];
        foot: string;
      };
    };
    demo: {
      kicker: string;
      title: string;
      lead: string;
      note: string;
      iframeTitle: string;
    };
    pains: { kicker: string; title: string; intro: string; items: IconText[] };
    workflow: {
      kicker: string;
      title: string;
      intro: string;
      phases: string[];
      stages: StageBrief[];
      note: string;
      linkLabel: string;
    };
    principles: { kicker: string; title: string; intro: string; items: PrincipleItem[] };
    origin: {
      kicker: string;
      exact: string;
      local: string;
      body: string;
      linkLabel: string;
    };
    cta: CtaBlock;
  };
  product: {
    hero: { kicker: string; title: string; lead: string; statusLine: string };
    workflow: {
      kicker: string;
      title: string;
      intro: string;
      phases: string[];
      stages: ProductStage[];
      note: string;
    };
    highlights: { kicker: string; title: string; intro: string; items: IconText[] };
    roles: { kicker: string; title: string; intro: string; items: IconText[] };
    scenarios: { kicker: string; title: string; intro: string; items: ScenarioItem[] };
    boundaries: { kicker: string; title: string; intro: string; items: string[] };
    cta: CtaBlock;
  };
  glossary: {
    hero: { kicker: string; title: string; lead: string; statusLine: string };
    note: string;
    terms: Term[];
    cta: CtaBlock;
  };
  faq: {
    hero: { kicker: string; title: string; lead: string; statusLine: string };
    items: FaqItem[];
    cta: CtaBlock;
  };
  about: {
    hero: { kicker: string; title: string; lead: string; statusLine: string };
    story: { kicker: string; title: string; paragraphs: string[] };
    origin: {
      kicker: string;
      title: string;
      exact: string;
      local: string;
      paragraphs: string[];
      points: { title: string; body: string }[];
    };
    beliefs: { kicker: string; title: string; intro: string; items: IconText[] };
    operator: {
      kicker: string;
      title: string;
      fallback: string;
      withCompany: string;
      body: string;
    };
    cta: CtaBlock;
  };
  contact: {
    hero: { kicker: string; title: string; lead: string; statusLine: string };
    email: { title: string; body: string; buttonLabel: string };
    wechat: { title: string; body: string; scanLabel: string; alt: string };
    phone: { caption: string };
    channels: { title: string; intro: string };
    include: { title: string; body: string; items: string[] };
    privacy: { title: string; body: string; linkLabel: string };
  };
  legal: {
    hero: {
      kicker: string;
      title: string;
      lead: string;
      updatedLabel: string;
      updatedDate: string;
    };
    controllerLabel: string;
    controllerFallback: string;
    controllerTemplate: string;
    privacy: LegalBlock;
    terms: LegalBlock;
  };
}
