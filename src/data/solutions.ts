import type { Lang, PageKey } from "./site";
import type { CtaBlock } from "./types";
import type { SheetSpecTable } from "./sheet";
import { solutionsZh } from "./solutions.zh";

export type SolutionKey =
  | "solution-ai-bid-writing"
  | "solution-private-deployment"
  | "solution-pre-bid-assessment";

export const solutionKeys: SolutionKey[] = [
  "solution-ai-bid-writing",
  "solution-private-deployment",
  "solution-pre-bid-assessment",
];

export function isSolutionKey(key: PageKey): key is SolutionKey {
  return (solutionKeys as string[]).includes(key);
}

export interface SolutionBlock {
  kicker: string;
  title: string;
  intro?: string;
  paragraphs?: string[];
  bullets?: string[];
  items?: { num?: string; title: string; body: string }[];
  note?: string;
}

export interface SolutionLink {
  key: PageKey;
  label: string;
  description: string;
}

export interface SolutionCopy {
  kicker: string;
  title: string;
  lead: string;
  summary: SheetSpecTable;
  blocks: SolutionBlock[];
  related: { kicker: string; title: string; intro: string; links: SolutionLink[] };
  faqsTitle: string;
  faqs: { q: string; a: string }[];
  cta: CtaBlock;
}

export const solutions: Record<Lang, Record<SolutionKey, SolutionCopy>> = {
  zh: solutionsZh,
  en: {
    "solution-ai-bid-writing": {
      kicker: "Solution · AI bid writing",
      title: "AI bid writing: analyze the tender requirement by requirement, then draft a source-linked bid",
      lead: "Draftender turns AI bid writing into a checkable process: read the tender document, build a requirement list, plan the response outline, draft the bid chapter by chapter, run internal review, and export the final bid in the tender's required order. Every requirement is covered, every paragraph traces back to the source, and every step is confirmed by a person — deployed on-premise so your data never leaves your network.",
      summary: {
        title: "AI bid writing summary",
        tag: "SPEC · SOLUTION 01",
        columns: ["Field", "Detail"],
        rows: [
          ["Capabilities", "Tender analysis · requirement list · response outline · chapter drafting · internal review"],
          ["Way of working", "AI drafts suggestions or content first; people confirm before it becomes official"],
          ["Outputs", "Requirement list / response outline / chapter content blocks / final Word / PDF"],
          ["Deployment", "On-premise · your own servers / intranet · data never leaves your network"],
          ["Status", "Officially launched · Now available"],
        ],
      },
      blocks: [
        {
          kicker: "01 · Why AI bid writing is hard",
          title: "AI bid writing is not only about generating text",
          intro:
            "Many AI writing tools start from a prompt and generate a whole article. In a bid, however, every paragraph must answer specific requirements in the tender, show where its facts come from, and be confirmed by the person responsible.",
          paragraphs: [
            "Draftender organizes tender response around one tender document: read the tender and scoring method, build a requirement list that can be confirmed item by item, plan the response outline, draft by chapter, run internal review, and assemble the final bid in the order the tender requires. It is not a one-shot generator for an entire bid; every stage produces something a person can check.",
            "Each content block shows its author, confidence, completeness, and sources; sources point back to the tender text, knowledge items, or source files. When AI revises human-edited content, Draftender shows a three-way comparison instead of silently overwriting it.",
          ],
        },
        {
          kicker: "02 · How AI bid writing works",
          title: "From tender analysis to chapter drafting in five concrete steps",
          intro: "The work is organized around read, assess, draft, review, and deliver — every step confirmed by a person.",
          items: [
            {
              num: "01",
              title: "Tender analysis",
              body: "Extract scoring methods item by item and break the tender into requirements linked to the original text; every requirement can be searched, filtered, and grouped for item-by-item assessment.",
            },
            {
              num: "02",
              title: "Requirement list and response outline",
              body: "Confirm the requirement list and bid decision, then link mandatory items, evaluation factors, chapters, and the format document list so every chapter knows what to cover before drafting starts.",
            },
            {
              num: "03",
              title: "Chapter drafting",
              body: "Draft content blocks per chapter with author, confidence, completeness, and sources. AI produces suggestions or drafts first; people adopt, edit, and confirm before content becomes official.",
            },
            {
              num: "04",
              title: "Internal review",
              body: "Before submission, check and score against the scoring method and internal review criteria, then produce a locatable issue list that flows back to bid drafting for revision.",
            },
            {
              num: "05",
              title: "Final export",
              body: "Assemble in the tender's required order (cover, contents page, index, format documents, body, attachments), backfill and validate page numbers and indexes, export Word with optional PDF, and archive.",
            },
          ],
          note: "The seven-stage workflow and related capabilities are in active development. Draftender is officially launched and now available; ask us by email about current capabilities.",
        },
        {
          kicker: "03 · Beyond generic writing tools",
          title: "Not another chat box — every paragraph has a source and a reviewer",
          intro: "The difference between a general AI writing tool and Draftender is the work object and the confirmation model.",
          bullets: [
            "One tender document as the anchor: requirement list, response outline, chapter content blocks, sources, review findings, and final export stay connected instead of being copied across separate documents.",
            "Traceable facts: content blocks carry sources, interpretation items link to the tender text, and review findings link to chapters and sources. AI facts without a source are capped at 40% confidence and flagged in review.",
            "People confirm the work: AI output starts as a suggestion or draft, not a conclusion; important content becomes official only after human review and confirmation.",
            "Output in the tender's format and order: no invented formats, section orders, or forms; format documents follow the confirmed list and the tender's template structure.",
          ],
        },
        {
          kicker: "04 · Fit and boundaries",
          title: "Who it is for — and what it does not do",
          paragraphs: [
            "Built for bid teams that respond to tender documents: bid leads, bid writers, technical and commercial experts, and internal review experts who want tender analysis, requirement lists, chapter drafting, and internal review in one traceable workflow.",
            "Boundaries: Draftender is an assistant workspace for bid teams. It does not provide automated bid submission, e-procurement platform integration, CA encryption, or bid upload; it does not provide electronic seals or signatures, legal advice, contract review, or pricing calculations, and it does not guarantee specific project outcomes. Signing, final judgment, and bid responsibility remain with people.",
            "Deployment: Draftender is deployed privately on-premise in your own environment or intranet, so your data never leaves your network. Contact us by email to discuss deployment options and environment requirements.",
          ],
        },
      ],
      related: {
        kicker: "Related · Keep exploring",
        title: "Explore the product, private deployment, and pre-bid assessment",
        intro: "If you are evaluating how AI bid writing fits your bid team's workflow, continue with these pages.",
        links: [
          {
            key: "product",
            label: "Product: seven-stage human-in-the-loop workflow",
            description: "See project intake, pre-bid assessment, tender interpretation, response outline, bid drafting, internal review, and final delivery.",
          },
          {
            key: "faq",
            label: "FAQ",
            description: "Read common questions about purchase, usage, human confirmation, traceability, export formats, and privacy.",
          },
          {
            key: "solution-private-deployment",
            label: "Private deployment",
            description: "Learn how on-premise deployment keeps data inside your network and what the boundaries are.",
          },
          {
            key: "solution-pre-bid-assessment",
            label: "Pre-bid assessment and tender workflow",
            description: "Decide whether to bid before reading requirements, drafting the bid, reviewing, and delivering.",
          },
        ],
      },
      faqsTitle: "AI bid writing FAQ",
      faqs: [
        {
          q: "Does AI bid writing generate an entire bid in one shot?",
          a: "No. Draftender breaks AI bid writing into confirmable steps — tender analysis, requirement list, response outline, chapter content blocks, internal review, and final delivery. AI produces suggestions or drafts first; people review and confirm before content becomes official.",
        },
        {
          q: "Can AI make up facts in the bid?",
          a: "Key facts are required to be traceable: content blocks carry sources that point back to the tender text, knowledge items, or source files; AI facts without a source are capped at 40% confidence and listed as review issues. Teams should still verify item by item.",
        },
        {
          q: "How is it different from general-purpose AI writing tools?",
          a: "General writing tools usually start from a prompt and generate text. Draftender organizes work around a tender document, connecting the requirement list, response outline, chapter content blocks, sources, internal review, and final export. Every step requires human confirmation.",
        },
        {
          q: "What formats can the final bid be exported in?",
          a: "Final assembly follows the tender's required order and exports Word with optional PDF, plus a read-only signature location checklist. Signing happens offline.",
        },
        {
          q: "Does AI bid writing support private deployment?",
          a: "Yes. Draftender is deployed privately on-premise in your own environment or intranet, so your data never leaves your network. For purchase, quotes, or deployment questions, email hello@draftender.com.",
        },
      ],
      cta: {
        kicker: "Contact · Get started",
        title: "Ready to bring AI bid writing to your next tender?",
        body: "To purchase, request a quote, ask about getting started, or discuss on-premise deployment, email us directly.",
        statusLine: "Officially launched — Draftender is now available.",
        primaryLabel: "Email the team",
        secondaryLabel: "Contact us",
      },
    },
    "solution-private-deployment": {
      kicker: "Solution · Private deployment",
      title: "Private deployment for AI tender response: on-premise so your data never leaves your network",
      lead: "Draftender is deployed privately on-premise in your own environment or intranet, so your data never leaves your network. Core company data used during bid writing — eligibility, financial, personnel, track-record, pricing, and contract information — stays in your hands, while the seven-stage human-in-the-loop workflow keeps every step confirmable.",
      summary: {
        title: "Private deployment summary",
        tag: "SPEC · SOLUTION 02",
        columns: ["Field", "Detail"],
        rows: [
          ["Positioning", "On-premise AI tender-response workspace"],
          ["Deployment", "Your own servers / intranet · data never leaves your network"],
          ["Best for", "Owners / IT / data-sensitive bid teams"],
          ["Way of working", "Seven stages, human in the loop · AI drafts first · people confirm"],
          ["Status", "Officially launched · Now available"],
        ],
      },
      blocks: [
        {
          kicker: "01 · Why private deployment",
          title: "Bid writing exposes core company data at the worst moment",
          paragraphs: [
            "Bid writing brings together sensitive company data: certificates, financials, personnel profiles, past project records, pricing, and contracts. That information often lives across document libraries and knowledge bases; sending it to an external online tool adds another layer of data-exposure risk.",
            "That is why Draftender is designed for private deployment: the system runs on your own servers or intranet, so your data never leaves your network. Core company data stays in your hands, and AI assistance stays inside the same environment you already control.",
          ],
        },
        {
          kicker: "02 · How private deployment works",
          title: "Runs in your own environment or intranet — data never leaves your network",
          items: [
            {
              num: "01",
              title: "Your own environment",
              body: "Draftender is deployed on your own servers or intranet. Tender documents and company data do not need to be uploaded to an external online tool; your data never leaves your network.",
            },
            {
              num: "02",
              title: "The workflow runs inside",
              body: "Project intake, pre-bid assessment, tender interpretation, response outline, bid drafting, internal review, and final delivery run inside your environment; the seven-stage workflow and related capabilities are in active development.",
            },
            {
              num: "03",
              title: "People confirm the work",
              body: "AI output starts as a suggestion or draft, not a conclusion. People confirm the work, and issues are flagged rather than decided for you.",
            },
            {
              num: "04",
              title: "Traceable facts",
              body: "Content blocks carry sources that point back to the tender text, knowledge items, or source files; AI facts without a source are capped at 40% confidence and flagged in review.",
            },
          ],
        },
        {
          kicker: "03 · Who it is for",
          title: "For owners, IT teams, and data-sensitive bid teams",
          paragraphs: [
            "Bid teams that respond to tender documents — especially organizations that care about data boundaries and want eligibility, financial, personnel, track-record, pricing, and contract information to stay in their own environment — should evaluate private deployment first. Typical stakeholders include bid leads, bid writers, technical and commercial experts, internal review experts, and the IT team responsible for environment and access.",
          ],
          bullets: [
            "Owners and business leads: concerned about data exposure during bid writing and whether AI assistance can fit a confirmable workflow.",
            "IT and security teams: focused on running on your own servers or intranet so your data never leaves your network, plus environment requirements.",
            "Bid teams: focused on practical outputs from tender analysis, requirement lists, response outlines, chapter drafting, internal review, and final delivery.",
          ],
        },
        {
          kicker: "04 · Capabilities and boundaries",
          title: "Private deployment, with clear boundaries",
          paragraphs: [
            "Draftender is an on-premise AI tender-response workspace, officially launched and now available. It organizes tender response around one tender document and puts traceable facts, human confirmation, and tender-required formats and order into the features and interactions.",
            "Boundaries: no automated bid submission, e-procurement platform integration, CA encryption, or bid upload; no electronic seals or signatures, legal advice, contract review, or pricing calculations; no guarantee of specific project outcomes, and it does not decide whether you should bid. Signing and final judgment remain with people.",
            "Email hello@draftender.com to discuss deployment options, environment requirements, and onboarding.",
          ],
        },
      ],
      related: {
        kicker: "Related · Keep exploring",
        title: "Explore AI bid writing, the product, and pre-bid assessment",
        intro: "Private deployment is usually evaluated by product and IT together; continue with these pages for capabilities and boundaries.",
        links: [
          {
            key: "product",
            label: "Product: seven-stage human-in-the-loop workflow",
            description: "See positioning, core objects, way of working, outputs, and product boundaries.",
          },
          {
            key: "faq",
            label: "FAQ",
            description: "Read common questions about private deployment, data handling, purchase, usage, traceability, and privacy.",
          },
          {
            key: "solution-ai-bid-writing",
            label: "AI bid writing",
            description: "Learn how tender analysis, requirement lists, and chapter drafting produce checkable outputs.",
          },
          {
            key: "solution-pre-bid-assessment",
            label: "Pre-bid assessment and tender workflow",
            description: "See the seven-stage workflow from deciding whether to bid through delivery.",
          },
        ],
      },
      faqsTitle: "Private deployment FAQ",
      faqs: [
        {
          q: "What is private deployment? Does our data get uploaded to you?",
          a: "Draftender is deployed privately on-premise in your own environment or intranet, so your data never leaves your network and there is no need to upload tender documents or company data to us. Sensitive eligibility, financial, personnel, track-record, pricing, and contract information stays in your own environment.",
        },
        {
          q: "Which teams is private deployment for?",
          a: "It is built for bid teams that respond to tender documents, especially organizations that care about data boundaries and want core company data to stay in their own environment, along with the IT team responsible for environment and access.",
        },
        {
          q: "How is data security addressed?",
          a: "Draftender uses private deployment so the system runs on your own servers or intranet and your data never leaves your network, supported by traceable sources, human confirmation, and AI that does not silently overwrite human edits. Environment and access controls remain managed by your organization; we do not claim unverified certifications or absolute security guarantees.",
        },
        {
          q: "Are all seven stages available?",
          a: "Draftender is officially launched and now available, while the product continues to evolve (in active development). The seven-stage human-in-the-loop workflow and related capabilities keep improving; ask us by email about current capabilities.",
        },
        {
          q: "How do I purchase or discuss private deployment?",
          a: "For purchase, quotes, getting started, or private deployment questions, email hello@draftender.com. We will discuss options based on your team and environment; the website does not list fixed price figures.",
        },
      ],
      cta: {
        kicker: "Contact · Get started",
        title: "Ready to evaluate on-premise AI tender response?",
        body: "To purchase, request a quote, ask about getting started, or discuss private deployment, email us directly.",
        statusLine: "Officially launched — Draftender is now available.",
        primaryLabel: "Email the team",
        secondaryLabel: "Contact us",
      },
    },
    "solution-pre-bid-assessment": {
      kicker: "Solution · Pre-bid assessment & tender workflow",
      title: "Pre-bid assessment and tender workflow: decide whether to bid before you write",
      lead: "Draftender organizes tender response into seven human-in-the-loop stages: pre-bid assessment first checks hard thresholds such as eligibility and the absolute bid deadline, then the team reads the tender, builds a requirement list, plans the response outline, drafts the bid, runs internal review, and assembles the final submission in tender order. Every stage has a confirmable output.",
      summary: {
        title: "Pre-bid assessment and workflow summary",
        tag: "SPEC · SOLUTION 03",
        columns: ["Field", "Detail"],
        rows: [
          ["Capabilities", "Pre-bid assessment · tender interpretation · response outline · bid drafting · internal review · final delivery"],
          ["Seven stages", "Project intake → pre-bid assessment → tender interpretation → response outline → bid drafting → internal review → final assembly & delivery"],
          ["Way of working", "AI drafts first · people confirm · issues are flagged, not decided for you"],
          ["Deployment", "On-premise · your own servers / intranet · data never leaves your network"],
          ["Status", "Officially launched · Now available"],
        ],
      },
      blocks: [
        {
          kicker: "01 · Pre-bid assessment",
          title: "Decide whether to bid before spending time writing",
          paragraphs: [
            "Pre-bid assessment puts two hard thresholds first: eligibility and the absolute bid deadline. AI evaluates them using the project brief, the tender document, and the reference answer libraries selected for the task, then puts the threshold checklist and assessment result on one card; the result is derived from threshold judgments.",
            "The assessment result does not block tender interpretation: even when the result is “not recommended”, you can enter tender interpretation manually. People can override, add evidence, or re-run the assessment. The final decision to bid remains with people.",
          ],
        },
        {
          kicker: "02 · Seven-stage tender workflow",
          title: "From project intake to final delivery: read → assess → draft → review → deliver",
          intro: "Each stage has inputs, key actions, and a smallest confirmable output; progression is flagged, never hard-blocked, and earlier stages remain editable.",
          bullets: [
            "01 Project intake: record the project, main tender document, clarifications, addenda, templates, and bid deadline; output the project brief and tender document.",
            "02 Pre-bid assessment: evaluate eligibility and the absolute bid deadline; output the threshold checklist and assessment result.",
            "03 Tender interpretation: break the tender into a requirement list linked to the original text, assess each item, and confirm the bid decision.",
            "04 Response outline: define volumes → chapters → sections, the format document list, owners, schedules, and coverage links.",
            "05 Bid drafting: draft chapter content blocks with author, confidence, completeness, and sources; fill format documents and forms using tender templates.",
            "06 Internal review: check and score against the scoring method and internal criteria; produce a locatable issue list pointing to chapters and tender text.",
            "07 Final assembly & delivery: assemble the complete bid in tender order, validate page numbers and indexes, export and archive, and generate a signature location checklist.",
          ],
          note: "The workflow runs in an on-premise deployment so data stays inside your corporate network. The seven-stage workflow and related capabilities are in active development; Draftender is officially launched and now available. Ask us by email about current capabilities.",
        },
        {
          kicker: "03 · How we work",
          title: "People confirm the work; issues are flagged, never decided for you",
          intro: "Draftender leaves judgment and confirmation with the people responsible while keeping every work object in one traceable workflow.",
          bullets: [
            "AI output starts as a suggestion or draft, not a conclusion; interpretation items, the response outline, chapters, review criteria, and review conclusions require human confirmation before becoming official.",
            "Key facts point back to the tender text, knowledge items, or source files; AI facts without a source are capped at 40% confidence and flagged as review issues.",
            "Stage progression, final generation, and export are not hard-blocked by content checks; missing items, unconfirmed content, risks, and deviations appear as reminders and an issue list for the team to judge.",
            "Chapter content uses “chapter + content block” as the single editable source of truth; generated drafts are snapshots, and AI revisions show a three-way comparison instead of silently overwriting human edits.",
          ],
        },
        {
          kicker: "04 · Fit and boundaries",
          title: "Which teams and projects it fits",
          paragraphs: [
            "Built for bid teams that respond to tender documents: bid leads, bid writers, technical and commercial experts, and internal review experts. It fits teams that want pre-bid judgment, requirement lists, writing, and internal review connected in one workflow.",
            "Boundaries: no automated bid submission, e-procurement platform integration, CA encryption, or bid upload; no electronic seals or signatures, legal advice, contract review, or pricing calculations; no guarantee of specific project outcomes, and it does not decide whether you should bid. Signing and final judgment remain with people.",
            "Draftender is deployed privately on-premise in your own environment or intranet, so your data never leaves your network. Email us to discuss deployment and onboarding.",
          ],
        },
      ],
      related: {
        kicker: "Related · Keep exploring",
        title: "Explore the product, AI bid writing, and private deployment",
        intro: "After placing pre-bid assessment in the full workflow, continue with bid writing and deployment.",
        links: [
          {
            key: "product",
            label: "Product: seven-stage human-in-the-loop workflow",
            description: "See the inputs, key actions, and smallest confirmable output for all seven stages.",
          },
          {
            key: "faq",
            label: "FAQ",
            description: "Read common questions about purchase, usage, human confirmation, traceability, export formats, and privacy.",
          },
          {
            key: "solution-ai-bid-writing",
            label: "AI bid writing",
            description: "Learn how tender analysis, requirement lists, response outlines, and chapter drafting work.",
          },
          {
            key: "solution-private-deployment",
            label: "Private deployment",
            description: "Learn how on-premise deployment keeps data inside your network and what the boundaries are.",
          },
        ],
      },
      faqsTitle: "Pre-bid assessment and workflow FAQ",
      faqs: [
        {
          q: "Does pre-bid assessment decide whether we should bid?",
          a: "No. Pre-bid assessment outputs a threshold checklist and assessment result derived from threshold judgments; people can override, add evidence, or re-run it. The final decision to bid remains with people.",
        },
        {
          q: "Can we continue tender interpretation if the assessment says “not recommended”?",
          a: "Yes. The assessment result does not block tender interpretation; you can enter interpretation manually even when the result is “not recommended”.",
        },
        {
          q: "Are all seven stages available now?",
          a: "Draftender is officially launched and now available, while the seven-stage workflow and related capabilities are in active development. Ask us by email about current capabilities; the live product is the reference.",
        },
        {
          q: "Who is this tender workflow for?",
          a: "It is built for bid teams that respond to tender documents: bid leads, bid writers, technical and commercial experts, and internal review experts. It supports private deployment so your data never leaves your network.",
        },
        {
          q: "What formats can final delivery export?",
          a: "Final assembly orders the bid as the tender requires (cover, contents page, index, format documents, body, attachments), validates page numbers and indexes, exports Word with optional PDF, archives the record, and generates a read-only signature location checklist.",
        },
      ],
      cta: {
        kicker: "Contact · Get started",
        title: "Ready to start your next tender with pre-bid assessment?",
        body: "To purchase, request a quote, ask about getting started, or discuss private deployment, email us directly.",
        statusLine: "Officially launched — Draftender is now available.",
        primaryLabel: "Email the team",
        secondaryLabel: "Contact us",
      },
    },
  },
};

export const solutionHome: Record<
  Lang,
  {
    kicker: string;
    title: string;
    intro: string;
    linkLabel: string;
    items: { key: SolutionKey; num: string; label: string; body: string }[];
  }
> = {
  zh: {
    kicker: "Solutions · 按场景了解",
    title: "从你正在处理的问题开始了解 Draftender。",
    intro: "三个入口分别对应 AI 写标书、私有化部署与投前评估工作流；每页只讲清一个过程，方便按团队关心的问题继续往下看。",
    linkLabel: "查看方案",
    items: [
      {
        key: "solution-ai-bid-writing",
        num: "01",
        label: "AI 写标书",
        body: "招标文件如何被逐条解读，要求清单、响应大纲与分章起草如何连成可核对的写作过程。",
      },
      {
        key: "solution-private-deployment",
        num: "02",
        label: "私有化部署标书方案",
        body: "部署在企业自己的服务器或内网，数据不出外网；写标书阶段的企业核心资料留在自己手里。",
      },
      {
        key: "solution-pre-bid-assessment",
        num: "03",
        label: "投前评估与投标工作流",
        body: "先判断能不能投，再读要求、写标书、审、交；七阶段每一步都有可确认产出。",
      },
    ],
  },
  en: {
    kicker: "Solutions · Explore by problem",
    title: "Start with the problem your team is solving.",
    intro: "Three entry points cover AI bid writing, private deployment, and pre-bid assessment; each page explains one process in depth.",
    linkLabel: "View solution",
    items: [
      {
        key: "solution-ai-bid-writing",
        num: "01",
        label: "AI Bid Writing",
        body: "How tender analysis, requirement lists, response outlines, and chapter drafting connect into a checkable writing process.",
      },
      {
        key: "solution-private-deployment",
        num: "02",
        label: "Private Deployment",
        body: "Runs in your own environment or intranet so your data never leaves your network and core company data stays in your hands.",
      },
      {
        key: "solution-pre-bid-assessment",
        num: "03",
        label: "Pre-Bid Assessment & Tender Workflow",
        body: "Decide whether to bid before reading requirements, drafting the bid, reviewing, and delivering across seven confirmable stages.",
      },
    ],
  },
};
