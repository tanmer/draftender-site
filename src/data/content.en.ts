import type { SiteContent } from "./types";

export const contentEn: SiteContent = {
  lang: "en",
  htmlLang: "en",
  brand: {
    subtitle: "AI tender-response workspace",
    statusLine: "Officially launched — Draftender is now available.",
    statusShort: "Officially launched · Now available",
  },
  meta: {
    home: {
      title: "Draftender — On-premise AI tender-response workspace | Your data never leaves your network",
      description:
        "Draftender is an on-premise AI tender-response workspace deployed in your own environment or intranet, so your data never leaves your network. AI assesses the tender and drafts the bid — turning a tender document into a submission-ready bid, every requirement covered, every fact traceable, every step confirmed by a person. Officially launched — Draftender is now available.",
    },
    product: {
      title: "Product — On-premise, seven-stage human-in-the-loop workflow | Draftender",
      description:
        "See how Draftender, deployed privately on-premise in your own environment or intranet, uses a seven-stage, human-in-the-loop workflow — project intake, pre-bid assessment, tender interpretation, response outline, bid drafting, internal review, and final assembly and delivery — so your data never leaves your network while bid teams read the tender and draft a submission-ready bid.",
    },
    glossary: {
      title: "Glossary — Tender response terms explained | Draftender",
      description:
        "The Draftender glossary explains tender, tender document, pre-bid assessment, requirement list, response outline, format documents, content block, source, internal review, and final assembly and delivery.",
    },
    faq: {
      title: "FAQ — On-premise deployment, purchase, usage, and privacy | Draftender",
      description:
        "Draftender FAQ: what on-premise / private deployment means, whether data is uploaded to us, availability, how to purchase or request a quote, the seven-stage human-in-the-loop workflow, traceability, export formats, and website privacy.",
    },
    about: {
      title: "About Draftender — On-premise deployment, name origin, and operator",
      description:
        "About Draftender: why we build an on-premise AI tender-response workspace so core company data stays in your own environment and never leaves your network, the name origin — Draftender = draft + tender, sharing one t — product principles, and operator details.",
    },
    contact: {
      title: "Contact us to purchase — Draftender is now available",
      description:
        "Contact Draftender to ask about on-premise deployment, purchase, a quote, or getting started: email hello@draftender.com. Officially launched — Draftender is now available.",
    },
    legal: {
      title: "Legal — Privacy Policy and Terms of Use | Draftender",
      description:
        "Draftender website Privacy Policy and Terms of Use: what we collect, how we use it, a 12-month retention period, no sharing or selling, access and deletion rights, and contact details.",
    },
    "style-tile": {
      title: "Draftender Style Tile — Brand & Interface Guidelines",
      description:
        "Draftender Brand & UI Style Tile: carbon black, paper white, and signal amber palette origins, typography hierarchy, buttons and status controls, surfaces and spacing, Lucide 2px icon guidelines, and examples of the seven-stage register and file flow.",
    },
    "solution-ai-bid-writing": {
      title: "AI Bid Writing — Tender Analysis and Source-Linked Drafting | Draftender",
      description:
        "Draftender's AI bid writing solution turns a tender document into a requirement list linked to the original text, then builds the response outline, drafts chapter by chapter, runs internal review, and exports the final bid in tender order. On-premise, data never leaves your network, every step confirmed by a person.",
    },
    "solution-private-deployment": {
      title: "Private Deployment for AI Tender Response — On-Premise, Data Stays Inside | Draftender",
      description:
        "Draftender private deployment: run the AI tender-response workspace on your own servers or intranet so your data never leaves your network and eligibility, financial, personnel, track-record, pricing, and contract data stays in your hands. See deployment, fit, and boundaries.",
    },
    "solution-pre-bid-assessment": {
      title: "Pre-Bid Assessment and Tender Workflow — Decide Whether to Bid First | Draftender",
      description:
        "Draftender's pre-bid assessment and tender workflow checks hard thresholds such as eligibility and the absolute bid deadline before reading the tender, building the requirement list, drafting the bid, running internal review, and delivering the final bid across seven confirmable stages.",
    },
    share: {
      title: "Share card kit — Draftender social cards and captions",
      description:
        "Draftender share card kit: six social cards with 1080×1440 PNG, SVG source files, and ready-to-copy captions for team and partner use.",
    },
  },
  nav: [
    { label: "Home", key: "home" },
    { label: "Product", key: "product" },
    { label: "Glossary", key: "glossary" },
    { label: "FAQ", key: "faq" },
    { label: "About", key: "about" },
    { label: "Contact", key: "contact" },
  ],
  ui: {
    skip: "Skip to content",
    mainNavAria: "Main navigation",
    langSwitchAria: "Language",
    langZh: "中文",
    langEn: "EN",
    headerCta: "Email the team",
    footerBlurb:
      "On-premise deployment. Your data never leaves your network. Read the tender, understand every requirement, and draft the bid. Draftender — AI tender-response workspace.",
    footerColumns: [
      {
        title: "Product",
        links: [
          { label: "Product", key: "product" },
          { label: "Glossary", key: "glossary" },
        ],
      },
      {
        title: "Resources",
        links: [
          { label: "FAQ", key: "faq" },
          { label: "About", key: "about" },
          { label: "AI Bid Writing", key: "solution-ai-bid-writing" },
          { label: "Private Deployment", key: "solution-private-deployment" },
          { label: "Pre-Bid Assessment & Tender Workflow", key: "solution-pre-bid-assessment" },
          { label: "Brand & UI Style Tile", key: "style-tile" },
          { label: "Share Card Kit", href: "/share/" },
          { label: "llms.txt (machine-readable)", href: "/en/llms.txt" },
        ],
      },
      {
        title: "Contact",
        links: [
          { label: "Contact us to purchase", key: "contact" },
          { label: "hello@draftender.com", mailto: true },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Legal", key: "legal" },
          { label: "Privacy Policy", key: "legal", anchor: "privacy" },
          { label: "Terms of Use", key: "legal", anchor: "terms" },
        ],
      },
    ],
    footerCopyright: "© 2026 Draftender™. All rights reserved.",
    footerTrademarkNote:
      "Draftender™ is a trademark of Draftender. Third-party names, products, and services mentioned are trademarks or registered trademarks of their respective owners.",
    onThisPage: "On this page",
    backHome: "Back to home",
    emailLabel: "Email",
    wechatLabel: "WeChat Work",
    phoneLabel: "Phone",
    companyLabel: "Operator",
  },
  home: {
    hero: {
      kicker: "On-premise deployment · Your data never leaves your network",
      titleHtml: "<span class=\"hl-box\">AI</span> assesses the tender.<br>Drafts <span class=\"hl-box\">the bid</span>.",
      leadHtml:
        "Draftender is an on-premise AI tender-response workspace deployed in your own environment or intranet, so your data never leaves your network. It turns a tender document into a submission-ready bid — every requirement covered, every fact traceable, every step confirmed by a person. <strong>Draftender is now available</strong>; contact us by email to purchase or ask about getting started.",
      primaryLabel: "Email the team",
      secondaryLabel: "Explore the product",
      meta: [
        "On-premise deployment · Data never leaves your network",
        "Seven-stage human-in-the-loop workflow",
        "Traceable sources for every fact",
        "Every step confirmed by a person",
      ],
      statusLine: "Officially launched — Draftender is now available.",
      card: {
        title: "WORKFLOW · Seven stages",
        verbs: [
          { term: "Read", label: "读", key: true },
          { term: "Assess", label: "评", key: false },
          { term: "Draft", label: "写", key: true },
          { term: "Review", label: "审", key: false },
          { term: "Deliver", label: "交", key: false },
        ],
        steps: [
          { num: "01", name: "Project intake", out: "Project brief + tender document" },
          { num: "02", name: "Pre-bid assessment", out: "Threshold checklist + result" },
          { num: "03", name: "Tender interpretation", out: "Requirement list + bid decision" },
          { num: "04", name: "Response outline", out: "Confirmed outline + format list" },
          { num: "05", name: "Bid drafting", out: "Chapter content blocks + forms" },
          { num: "06", name: "Internal review", out: "Review results + issue list" },
          { num: "07", name: "Final assembly", out: "Word / PDF + signature checklist" },
        ],
        foot: "Workflow illustration · Seven-stage workflow in active development",
      },
    },
    demo: {
      kicker: "Product demo · Tender task animation",
      title: "Turn a 144-page tender into checkable tasks.",
      lead: "See how Draftender works through seven task rows: starting from the scoring table on page 76 of a 144-page tender, it extracts 7 interpretation points and 12 requirements, drafts the commercial and technical bids in parallel as source-linked content blocks, and after review passes, assembles and exports the final PDF in tender order. Every requirement is covered, every paragraph traces back to the source, and every step is confirmed by a person.",
      note: "Sample data · a 144-page tender broken into seven task rows; every requirement traces back to its source and every paragraph is confirmed by a person.",
      iframeTitle: "Draftender tender task animation: turning a 144-page tender into checkable tasks",
    },
    pains: {
      kicker: "Why Draftender · Six bottlenecks and data exposure risk",
      title: "Bid work is hard — and exposing core company data makes it riskier.",
      intro:
        "From reading to delivery, teams re-read the same pages, copy requirements across chapters, chase sources, and rewrite drafts. Bid work also brings together sensitive eligibility, financial, personnel, track-record, pricing, and contract data; general online tools can leave teams worried about data leaving their network. Draftender puts each bottleneck back into one confirmable workflow and uses on-premise deployment so data stays inside your network.",
      items: [
        {
          icon: "doc",
          title: "Too much to read",
          body: "Tender documents run to hundreds of pages, with eligibility, disqualification clauses, scoring, and technical parameters spread across chapters.",
        },
        {
          icon: "scale",
          title: "Slow to judge",
          body: "Whether to bid, what is missing, and where the risk sits often surface halfway through drafting. Pre-bid assessment puts hard thresholds first — eligibility and the absolute bid deadline.",
        },
        {
          icon: "list",
          title: "Easy to miss requirements",
          body: "The same requirement gets copied into several chapters; one omission can disqualify a bid. The requirement list, response outline, and coverage links keep requirements tied to chapters.",
        },
        {
          icon: "link",
          title: "Facts without sources",
          body: "Company facts, certificates, track records, and personnel details live across the document library and knowledge base. Content blocks carry sources, confidence, and completeness so key facts point back to the original text.",
        },
        {
          icon: "pen",
          title: "Edits that drift",
          body: "Uncontrolled generation of an entire bid does not work, and AI edits can overwrite what a person wrote. When AI revises human-edited content, Draftender shows a three-way comparison instead of silently overwriting it.",
        },
        {
          icon: "review",
          title: "Review without a shared standard",
          body: "Before submission, teams lack one review standard and a locatable issue list. Internal review checks and scores against the scoring method and internal criteria, then points each finding to a chapter and source.",
        },
      ],
    },
    workflow: {
      kicker: "How it works · Seven stages",
      title: "One workspace. Seven stages. A person confirms every step.",
      intro:
        "From project intake to final assembly, every stage has a confirmable output. AI drafts suggestions and content first; nothing becomes official until a person reviews and adopts it.",
      phases: ["Read", "Assess", "Draft", "Review", "Deliver"],
      stages: [
        { num: "01", name: "Project intake", out: "Project brief + tender document" },
        { num: "02", name: "Pre-bid assessment", out: "Threshold checklist + assessment result" },
        { num: "03", name: "Tender interpretation", out: "Requirement list + bid decision" },
        { num: "04", name: "Response outline", out: "Confirmed outline + format document list" },
        { num: "05", name: "Bid drafting", out: "Chapter content blocks + forms / deviations / pricing table" },
        { num: "06", name: "Internal review", out: "Review results + issue list" },
        { num: "07", name: "Final assembly & delivery", out: "Word / PDF + signature location checklist + archive" },
      ],
      note: "The workflow runs in an on-premise deployment so data stays inside your corporate network. The seven-stage workflow and related capabilities are in active development. Draftender is officially launched and now available.",
      linkLabel: "Explore the product in detail",
    },
    principles: {
      kicker: "Principles · How we work",
      title: "People confirm the work; issues are flagged, never decided for you.",
      intro:
        "Draftender is an assistant for bid teams deployed in your own environment, not an automated replacement for the people who own the bid. Your data never leaves your network, and people confirm the work.",
      items: [
        {
          num: "01",
          title: "AI drafts. People confirm.",
          body: "Interpretation items, the response outline, chapters, review criteria, and review conclusions all require human confirmation. AI writes start as suggestions or drafts awaiting confirmation.",
        },
        {
          num: "02",
          title: "Everything traceable",
          body: "Key facts point back to the tender text, knowledge items, or source files; content blocks carry sources. AI-generated facts without a source are capped at 40% confidence and flagged as review issues.",
        },
        {
          num: "03",
          title: "Follow the tender's format and order",
          body: "Draftender does not invent formats or reorder required sections. Format documents follow the confirmed list and the tender's template structure; final assembly follows cover, contents page, index, format documents, body, and attachments.",
        },
        {
          num: "04",
          title: "Flag issues; leave decisions to people",
          body: "Stage progression, final generation, and export are not blocked by content checks. Missing items, unconfirmed content, risks, and deviations appear as reminders and an issue list for the team to judge.",
        },
      ],
    },
    origin: {
      kicker: "Name origin",
      exact:
        "Draftender = draft + tender, sharing one t — read the tender, understand every requirement, and draft the bid.",
      local: "Draftender = draft + tender, sharing one t.",
      body: "In British English, a tender is the document you respond to (and the bid you submit); to draft is to write the bid. Joining the two words around their shared t mirrors the work: read the tender, understand every requirement, and draft the bid. The fixed subtitle — AI tender-response workspace — keeps the meaning clear.",
      linkLabel: "Read the full name origin on About",
    },
    cta: {
      kicker: "Contact · Get started",
      title: "Ready to bring your next tender into Draftender?",
      body: "To purchase, request a quote, ask about getting started, or discuss on-premise deployment, email us directly — we will reply to your inquiry.",
      statusLine: "Officially launched — Draftender is now available.",
      primaryLabel: "Email the team",
      secondaryLabel: "Contact us",
    },
  },
  product: {
    hero: {
      kicker: "Product · On-premise deployment",
      title: "From tender document to a submission-ready bid.",
      lead: "Draftender is an on-premise AI tender-response workspace deployed on your own servers or intranet — your data never leaves your network and core company data stays in your hands. It organizes tender-response work around one tender document: understand the requirements and judge whether to bid, build the response outline, draft chapter by chapter, run internal review, and assemble the final bid in the order the tender requires. Every stage has a confirmable output; AI drafts first and people confirm.",
      statusLine: "Officially launched — Draftender is now available.",
    },
    workflow: {
      kicker: "How it works · Seven stages",
      title: "Seven stages, from project intake to final assembly and delivery.",
      intro:
        "Each stage has inputs, key actions, and a smallest confirmable output. Progression is flagged, never hard-blocked; you can revisit and edit earlier stages, and downstream stages are marked stale when upstream content changes.",
      phases: ["Read", "Assess", "Draft", "Review", "Deliver"],
      stages: [
        {
          num: "01",
          phase: "Read",
          name: "Project intake",
          summary: "Record which project you are bidding for, which tender document applies, and when the bid closes.",
          actions: [
            "Link the main tender document and add clarifications, addenda, and template files; documents can be added later.",
            "Record the 10 project brief fields; “fill from tender document” extracts brief fields with page references, and AI writes start as drafts awaiting confirmation.",
            "After intake is confirmed, you can start AI analysis to prepare pre-analysis drafts for later stages.",
          ],
          output: "Project brief: tender document + 10 brief fields + clarifications / addenda",
        },
        {
          num: "02",
          phase: "Assess",
          name: "Pre-bid assessment",
          summary: "Check the hard thresholds first: can we bid, and what is missing?",
          actions: [
            "AI evaluates two kinds of hard thresholds — eligibility and the absolute bid deadline — using facts from the reference answer libraries selected for the task.",
            "You can enter multiple bidding entities (including consortia). The result is derived from threshold judgments; people override, add evidence, or re-run the assessment.",
            "The assessment result does not block tender interpretation: you can enter interpretation manually even when the result is “not recommended”.",
          ],
          output:
            "Pre-bid assessment card: threshold checklist + assessment result (bid / needs manual judgment / do not bid / insufficient information · on hold)",
        },
        {
          num: "03",
          phase: "Read",
          name: "Tender interpretation",
          summary: "Break the tender into a requirement list and judge, item by item, whether each requirement can be met.",
          actions: [
            "AI extracts scoring methods item by item; every requirement in the list links back to the tender text and can be searched, filtered, and sliced by category.",
            "Assess and confirm each requirement in a drawer; a “meets” judgment can link to evidence from the knowledge base or a source file, and missing evidence is flagged without blocking manual judgment.",
            "People confirm the compliance assessment, the requirement list, and the bid decision (bid / conditionally bid / do not bid).",
          ],
          output: "Requirement list + bid decision",
        },
        {
          num: "04",
          phase: "Draft",
          name: "Response outline",
          summary: "Define the structure of the bid, what each chapter must cover, and the format document list and order.",
          actions: [
            "Extract and confirm the format document list (name / order / signature / template), separating format documents, body content, and attachments.",
            "Build the volume → chapter → section structure (up to 6 levels; 3–4 levels are common) and plan owners and schedules.",
            "Link mandatory interpretation items and evaluation factors to chapters to establish coverage.",
          ],
          output: "Confirmed response outline + format document list + coverage links + volumes",
        },
        {
          num: "05",
          phase: "Draft",
          name: "Bid drafting",
          summary: "Write body content chapter by chapter and fill format documents and forms using the tender templates.",
          actions: [
            "Write content blocks per chapter; each block shows author, confidence, completeness, and sources. AI tasks produce suggestions first; people adopt, edit, and confirm.",
            "Fill format documents using the tender's template structure and attach evidence; deviation tables respond line by line with + / = / -; pricing tables are validated structurally, while prices are entered and confirmed by people.",
            "When AI revises human-edited content, a three-way comparison is shown instead of silent overwriting. AI facts without a source are capped at 40% confidence and flagged as review issues.",
          ],
          output: "Chapter body + documented format files + confirmed content",
        },
        {
          num: "06",
          phase: "Review",
          name: "Internal review",
          summary: "Before submission, check and score against the scoring method and internal review criteria, and surface risks.",
          actions: [
            "AI pre-drafts review criteria (including format scores and format baselines); people review and confirm before the review runs.",
            "Rule checks + combined scores from three independent expert reviewers + format checks; people score item by item, AI scores are reference only, and official scores are human scores.",
            "Every finding and issue points back to its chapter and the tender text. Issue severity is a risk signal, and the issue list flows back to bid drafting for revision.",
          ],
          output: "Review results + issue list + review index framework",
        },
        {
          num: "07",
          phase: "Deliver",
          name: "Final assembly & delivery",
          summary: "Assemble the complete bid in the order the tender requires, export, archive, and provide a signature location checklist.",
          actions: [
            "Assemble in the tender's required order: cover → bid contents page → review index table → format documents → body → attachments (split into volumes when required).",
            "Backfill and validate page numbers and the three indexes, then recheck format, chapter text, and numbering. Final delivery only tunes layout; content changes go back to bid drafting.",
            "Export Word (optionally PDF) and archive the record. The signature location checklist is read-only and searchable; signing happens offline.",
          ],
          output: "Final Word / PDF + signature location checklist + archive record",
        },
      ],
      note: "The workflow runs in an on-premise deployment so data stays inside your corporate network. The seven-stage workflow and related capabilities are in active development. Draftender is officially launched and now available. Ask us by email about current capabilities.",
    },
    highlights: {
      kicker: "Why it works · Product principles",
      title: "Not another chat box — every step produces something a person can confirm.",
      intro: "AI output starts as a suggestion or draft, not a conclusion. People confirm the work, every fact is traceable, and the whole system runs on your own servers or intranet — your data never leaves your network.",
      items: [
        {
          icon: "check",
          title: "People confirm the work",
          body: "Interpretation items, response outline, chapters, review criteria, and review conclusions all require human confirmation. AI writes start as suggestions or drafts and become official only after people confirm.",
        },
        {
          icon: "layers",
          title: "One editable source of truth",
          body: "Chapter content uses “chapter + content block” as its single editable source of truth. Generated drafts are snapshots, not a second editable copy, and AI never silently overwrites human edits.",
        },
        {
          icon: "link",
          title: "Traceable throughout",
          body: "Key facts point back to the tender text, knowledge items, or source files. Content blocks carry sources, interpretation items link to the tender text, and review findings link to chapters and sources.",
        },
        {
          icon: "clock",
          title: "Visible failures, recoverable long tasks",
          body: "Missing documents, permissions, unavailable services, or subpar AI output are explained clearly. Reading long documents, drafting long chapters, and generating Word files show progress and can be stopped and retried.",
        },
        {
          icon: "doc",
          title: "Output in the tender's format and order",
          body: "Draftender does not invent formats. Format documents follow the confirmed list and template structure; final assembly follows cover, contents page, index, format documents, body, and attachments.",
        },
        {
          icon: "scale",
          title: "People decide; the system flags",
          body: "Stage progression, final generation, and export are not hard-blocked by content checks. Risks and missing items appear as reminders for the team to judge and own.",
        },
      ],
    },
    roles: {
      kicker: "Who it's for · Team roles",
      title: "Four roles in a bid team, sharing one workflow.",
      intro: "From bid lead to internal reviewer, each person handles only what they need to confirm, with consistent and traceable outputs.",
      items: [
        {
          icon: "user",
          title: "Bid lead",
          body: "Decide whether to bid and where to compete: create tasks, handle pre-bid overrides or holds, review interpretation conclusions, confirm stages, and export the final bid.",
        },
        {
          icon: "pen",
          title: "Bid writer",
          body: "Read less source text, rewrite less, and miss fewer requirements: work from the interpretation list, maintain the response outline, draft chapter by chapter, and resolve gaps.",
        },
        {
          icon: "users",
          title: "Technical / commercial expert",
          body: "Contribute facts and judgment only in the chapters you know: add content, confirm facts, and resolve review findings.",
        },
        {
          icon: "review",
          title: "Internal review expert",
          body: "Find disqualification risks and point losses before submission: maintain review criteria, review results, and request revisions.",
        },
      ],
    },
    scenarios: {
      kicker: "Use cases",
      title: "Three common tasks, one connected workflow.",
      intro: "From deciding whether to bid, to drafting without missing requirements, to reviewing with evidence before submission.",
      items: [
        {
          title: "Read the tender and decide whether to bid",
          body: "The bid lead links the main tender document, records the project brief and bid deadline, and starts the pre-bid assessment. Threshold judgments and their evidence appear on one card; the result is derived from thresholds, and people can override or add evidence.",
          points: [
            "Primary role: bid lead / decision maker",
            "Output: pre-bid assessment card (threshold checklist + assessment result)",
          ],
        },
        {
          title: "Turn hundreds of pages into a writing list that misses nothing",
          body: "Tender interpretation extracts scoring items and requirements into a list and confirms compliance item by item. The response outline then links mandatory items, evaluation factors, chapters, and format documents — so every chapter knows what to cover before writing begins.",
          points: [
            "Primary roles: bid writer / technical and commercial experts",
            "Output: requirement list, bid decision, confirmed response outline and coverage links",
          ],
        },
        {
          title: "Run an evidence-based internal review before submission",
          body: "Internal review checks and scores against the scoring method and internal criteria, then produces a locatable issue list. Issues flow back to bid drafting for revision, and the review index framework connects to page-number backfilling in final delivery.",
          points: [
            "Primary roles: internal review expert / bid lead",
            "Output: review results, issue list, review index framework",
          ],
        },
      ],
    },
    boundaries: {
      kicker: "Boundaries",
      title: "What Draftender does — and what it does not do.",
      intro: "It is an assistant workspace deployed in your own environment for bid teams, not a replacement for professional judgment or the bidder's responsibility.",
      items: [
        "No automated bid submission, e-procurement platform integration, CA encryption, or bid upload. No electronic seals or electronic signatures: signing happens offline, and the system provides a read-only signature location checklist.",
        "No legal advice, contract review, or pricing calculations; prices are entered and confirmed by people.",
        "No guarantee of specific project outcomes, and it does not decide whether you should bid. Assessment results, risk signals, and issue lists are references only.",
        "The seven-stage workflow and related capabilities are in active development. Ask us by email about current capabilities; the live product is the reference.",
      ],
    },
    cta: {
      kicker: "Contact · Get started",
      title: "Want to see whether Draftender fits your bid team?",
      body: "To purchase, request a quote, ask about getting started, or discuss on-premise deployment, email us directly.",
      statusLine: "Officially launched — Draftender is now available.",
      primaryLabel: "Email the team",
      secondaryLabel: "Contact us",
    },
  },
  glossary: {
    hero: {
      kicker: "Glossary",
      title: "Tender response and Draftender glossary",
      lead: "One page explaining the terms used in tenders, tender responses, and the Draftender workflow. Each entry gives a clear definition so teams can share the same vocabulary and search engines and AI assistants can cite it accurately.",
      statusLine: "Officially launched — Draftender is now available.",
    },
    note: "Definitions follow Draftender's product language. The primary term is tender; RFP / RFQ / bid / proposal are listed only as related synonyms.",
    terms: [
      {
        id: "tender",
        term: "Tender",
        alt: "招标 / 投标",
        definition:
          "In British English, a tender as a noun can mean a formal bid or the tender document itself, and as a verb it means to bid; it also appears in “put out to tender”. Draftender uses tender as its primary term for the tender document you respond to and the tender-response work, and explains its relationship to RFP, RFQ, bid, and proposal in the FAQ and glossary.",
      },
      {
        id: "rfp-rfq-bid-proposal",
        term: "RFP / RFQ / bid / proposal",
        definition:
          "Related procurement and bidding terms: RFP (request for proposal), RFQ (request for quotation), bid (a tender offer or bid document, more common in American English), and proposal (a proposed solution document). Draftender uses tender as its primary term across most pages and lists these only as synonyms in the FAQ and glossary.",
      },
      {
        id: "tender-document",
        term: "Tender document",
        definition:
          "The requirement package issued by the buyer, usually containing eligibility conditions, scoring methods, technical parameters, commercial terms, required bid formats, and the bid deadline; often hundreds of pages long.",
      },
      {
        id: "bid-deadline",
        term: "Bid deadline",
        definition:
          "The absolute submission cutoff defined in the tender document. It is one of the two hard thresholds in pre-bid assessment; the other is eligibility.",
      },
      {
        id: "pre-bid-assessment",
        term: "Pre-bid assessment",
        definition:
          "Stage 2 of the seven-stage workflow: AI evaluates hard thresholds from the project brief, the tender document, and the selected reference answer libraries, then derives an assessment result. People can override, add evidence, or re-run the assessment; the result does not block tender interpretation.",
      },
      {
        id: "assessment-result",
        term: "Assessment result",
        definition:
          "One of four conclusions derived from threshold judgments: bid, needs manual judgment, do not bid, or insufficient information · on hold. It is not the final bid decision and has no skip or manual-pick option.",
      },
      {
        id: "tender-interpretation",
        term: "Tender interpretation",
        definition:
          "Stage 3: break the tender document into a requirement list, assess compliance item by item, and have people confirm the bid decision. Every requirement links to the tender text and can be searched, filtered, and sliced by category.",
      },
      {
        id: "requirement-list",
        term: "Requirement list",
        definition:
          "The set of requirement items extracted from the tender document, organized by qualification, scoring method, technical parameters, and other categories. Each item can be assessed with evidence and feeds coverage in the response outline.",
      },
      {
        id: "bid-decision",
        term: "Bid decision",
        definition:
          "The final conclusion confirmed by people during tender interpretation: bid, conditionally bid, or do not bid. Reasons, conditions, and override notes are optional; when it differs from the pre-bid derived result, both versions remain available for reference.",
      },
      {
        id: "response-outline",
        term: "Response outline",
        definition:
          "Stage 4: define the structure of the bid — volumes → chapters → sections, the format document list and order — and establish coverage links between mandatory interpretation items, evaluation factors, and chapters.",
      },
      {
        id: "format-documents",
        term: "Format documents",
        definition:
          "Letters, forms, certificates, and other documents the tender requires, with names, order, signature requirements, and templates defined by the tender. Draftender fills them using the confirmed list and the tender template structure, and people confirm them.",
      },
      {
        id: "content-block",
        term: "Content block",
        definition:
          "A paragraph, table, image, or other body unit inside a chapter. Each block shows its author (AI-written or manually written), confidence, completeness, and sources. Chapter content uses “chapter + content block” as its single editable source of truth.",
      },
      {
        id: "source",
        term: "Source",
        definition:
          "The tender text, knowledge item, or source file that supports content or a fact. Draftender requires key facts to point back to the original text or file; content blocks carry sources, and AI-generated facts without a source are capped at 40% confidence and listed as review issues.",
      },
      {
        id: "internal-review",
        term: "Internal review",
        definition:
          "Stage 6: preliminary review, comprehensive scoring, format scores, and format checks against the scoring method and internal criteria, producing an issue list and a review index framework. Three AI expert scores are reference only; official scores are human scores.",
      },
      {
        id: "final-delivery",
        term: "Final assembly & delivery",
        definition:
          "Stage 7: assemble the complete bid in the order the tender requires, backfill and validate page numbers and indexes, recheck format, export Word (optionally PDF), archive, and generate a signature location checklist. Signing happens offline.",
      },
    ],
    cta: {
      kicker: "Contact · Get started",
      title: "Want to see how these terms map to your next bid?",
      body: "To purchase, request a quote, or ask about getting started, email us directly.",
      statusLine: "Officially launched — Draftender is now available.",
      primaryLabel: "Email the team",
      secondaryLabel: "Contact us",
    },
  },
  faq: {
    hero: {
      kicker: "FAQ",
      title: "Frequently asked questions about Draftender",
      lead: "On-premise deployment, where data lives, purchase, how the human-in-the-loop workflow works, traceability, export formats, and privacy — every answer matches the visible page content and the FAQ structured data.",
      statusLine: "Officially launched — Draftender is now available.",
    },
    items: [
      {
        id: "available",
        q: "Is Draftender available now?",
        a: "Yes. Draftender is officially launched and now available. To purchase, request a quote, or ask about getting started, email hello@draftender.com.",
      },
      {
        id: "what",
        q: "What is Draftender?",
        a: "Draftender is an on-premise AI tender-response workspace that turns a tender document into a submission-ready bid — every requirement covered, every fact traceable, every step confirmed by a person. It is deployed in your own environment or intranet so your data never leaves your network, and organizes work into seven stages: project intake, pre-bid assessment, tender interpretation, response outline, bid drafting, internal review, and final assembly and delivery.",
      },
      {
        id: "private-deployment",
        q: "Is Draftender an on-premise / private deployment? Does our data get uploaded to you?",
        a: "Yes. Draftender is deployed privately on-premise: it runs in your own environment or intranet, so your data never leaves your network and there is no need to upload tender documents or company data to us. Sensitive eligibility, financial, personnel, track-record, pricing, and contract information used during bid writing stays in your own environment. Email hello@draftender.com to discuss deployment options and environment requirements.",
      },
      {
        id: "different",
        q: "How is it different from general-purpose AI writing tools?",
        a: "General writing tools usually start from a prompt and generate text. Draftender organizes work around a tender document: evaluate hard thresholds such as eligibility and the bid deadline, extract a requirement list and assess each item, build a response outline and coverage links, draft chapters with sources, confidence, and completeness, run internal review before submission, and assemble and export the final bid in the order the tender requires. Every step requires human confirmation. Draftender is also deployed privately on-premise, so core company data stays on your own servers and intranet and never leaves your network.",
      },
      {
        id: "purchase",
        q: "How do I purchase, and how is pricing determined?",
        a: "Draftender is officially launched and now available. For purchase, a quote, and getting started, email hello@draftender.com. We will discuss options based on your team; the website does not list fixed price figures.",
      },
      {
        id: "automation",
        q: "Does it submit bids automatically, decide for me, or guarantee a win?",
        a: "No. Draftender is an assistant workspace for bid teams: stage progression, risk signals, and issue lists are reminders only, and it does not decide whether you should bid. It does not provide automated bid submission, electronic seals, or legal advice, and it does not guarantee specific project outcomes. Signing and final judgment remain with people.",
      },
      {
        id: "human-control",
        q: "Will AI silently change what I wrote?",
        a: "No silent overwriting. AI output starts as suggestions or drafts awaiting confirmation and becomes official only after people confirm it. When AI revises human-edited content, a three-way comparison is shown. Chapter content uses “chapter + content block” as the single source of truth; generated drafts are snapshots and do not overwrite human versions.",
      },
      {
        id: "traceable",
        q: "Does content have sources? Can AI make up facts?",
        a: "Key facts are required to be traceable: content blocks carry sources that point back to the tender text, knowledge items, or source files; interpretation items link to the tender text, and review findings link to chapters and sources. AI-generated facts without a source are capped at 40% confidence and listed as review issues. Teams should still verify item by item.",
      },
      {
        id: "export",
        q: "What formats can the final bid be exported in? How does signing work?",
        a: "Final assembly and delivery order the bid as the tender requires (cover, bid contents page, review index table, format documents, body, attachments; volumes when needed), backfill and validate page numbers and indexes, export Word with optional PDF, and archive to the document library. The system produces a read-only signature location checklist; signing happens offline and electronic seals or handwritten signatures are not provided.",
      },
      {
        id: "stage-status",
        q: "Are all seven stages available?",
        a: "Draftender is officially launched and now available, and the product continues to evolve (in active development). The seven-stage human-in-the-loop workflow and related capabilities keep improving; ask us by email about current capabilities, and the live product is the reference.",
      },
      {
        id: "fit",
        q: "Which teams and projects is it for?",
        a: "It is built for bid teams that respond to tender documents: bid leads, bid writers, technical and commercial experts, and internal review experts. To check whether it fits your project type, tender language, delivery model, or on-premise deployment environment, email hello@draftender.com with your context and we will confirm with you.",
      },
      {
        id: "name",
        q: "What does the name Draftender mean?",
        a: "Draftender = draft + tender, sharing one t — read the tender, understand every requirement, and draft the bid. Tender is the document you respond to; draft is writing the bid.",
      },
      {
        id: "privacy",
        q: "What information does the website collect?",
        a: "This is a static website: the current version has no forms, no cookie-based analytics or advertising scripts, and no cookie consent banner. If you contact us by email (hello@draftender.com), WeChat Work, or phone, the email address, name, team name, and inquiry details you choose to provide are used only to reply to your inquiry, are not shared or sold, and are retained for 12 months after your last contact. You can request access or deletion at any time. See the Legal page for details.",
      },
    ],
    cta: {
      kicker: "Contact · Get started",
      title: "Have another question? Email us directly.",
      body: "To purchase, request a quote, ask about getting started, or learn about on-premise deployment, contact the Draftender team by email.",
      statusLine: "Officially launched — Draftender is now available.",
      primaryLabel: "Email the team",
      secondaryLabel: "Contact us",
    },
  },
  about: {
    hero: {
      kicker: "About",
      title: "Every tender document deserves to be read properly.",
      lead: "Draftender is an on-premise AI tender-response workspace built by the Draftender team. Bid writing brings together sensitive eligibility, financial, personnel, track-record, pricing, and contract data — so we chose private deployment: your data never leaves your network, and core company data stays in your hands.",
      statusLine: "Officially launched — Draftender is now available.",
    },
    story: {
      kicker: "Why we build it",
      title: "Bid work should not depend on re-reading everything and copying requirements by hand — or on risking core data outside your network.",
      paragraphs: [
        "Bid teams face hundreds of pages of tender documents: eligibility, disqualification clauses, scoring methods, technical parameters, and format requirements spread across chapters. Whether to bid often becomes clear only halfway through drafting; the same requirement gets copied into several chapters; and company facts, certificates, and track records sit in different places. Even more importantly, bid writing brings together sensitive eligibility, financial, personnel, track-record, pricing, and contract information; sending that material to an external online tool adds another layer of data-exposure risk.",
        "Draftender puts that work back into one clear workflow: read the tender and break it into requirements linked to the original text, judge hard thresholds, build a response outline with coverage links, draft chapter by chapter, run internal review, and assemble a submission-ready bid in the order the tender requires. That is why Draftender is deployed privately on-premise, running on your own servers or intranet so your data never leaves your network; AI drafts suggestions and content first, and people review and confirm every step.",
      ],
    },
    origin: {
      kicker: "Name origin",
      title: "Draftender = draft + tender, sharing one t",
      exact:
        "Draftender = draft + tender, sharing one t — read the tender, understand every requirement, and draft the bid.",
      local: "Draftender = draft + tender, sharing one t — the shared letter joins reading the tender with drafting the bid.",
      paragraphs: [
        "In British English, tender is the document you respond to (and the bid you submit); to draft is to write the bid. Joining the two words around their shared t mirrors the order of the work: read the tender, understand every requirement, and draft the bid.",
        "The name could also be misread in the opposite direction — as drafting a tender document. That is why the site consistently uses the fixed subtitle “Draftender — AI tender-response workspace” (Chinese: “Draftender — AI 招投标响应工作台”) and this fixed name origin line to keep the meaning clear.",
      ],
      points: [
        {
          title: "draft",
          body: "Draft the bid: turn requirements into structured, sourced, confirmable response content.",
        },
        {
          title: "tender",
          body: "The tender document: read it first to understand eligibility, scoring, technical, and format requirements.",
        },
        {
          title: "shared t",
          body: "One letter joining reading the tender and drafting the bid — and a reminder that every step needs human confirmation.",
        },
      ],
    },
    beliefs: {
      kicker: "What we believe · Product principles",
      title: "Four principles behind the product",
      intro: "These principles live in the features and interactions, and in the way we describe the product on this site. On-premise deployment is the foundation: your data never leaves your network and core company data stays in your hands.",
      items: [
        {
          icon: "check",
          title: "People confirm the work",
          body: "AI output starts as a suggestion or draft, not a conclusion. Important content becomes official only after people review and adopt it.",
        },
        {
          icon: "link",
          title: "Traceable throughout",
          body: "Key facts point back to the tender text, knowledge items, or source files; AI facts without a source are clearly marked with limited confidence.",
        },
        {
          icon: "doc",
          title: "Output as the tender requires",
          body: "No invented formats, section orders, or forms. Format documents and the final bid follow what the tender document specifies.",
        },
        {
          icon: "scale",
          title: "Describe capabilities and limits honestly",
          body: "We state only verifiable capabilities and do not invent customers, data, or certifications. We do not promise project outcomes; judgment stays with the people responsible.",
        },
      ],
    },
    operator: {
      kicker: "Operator",
      title: "Operator and contact",
      fallback: "Operated by the Draftender team — contact hello@draftender.com",
      withCompany: "Draftender is operated by {company}. Contact: hello@draftender.com.",
      body: "For purchase, quotes, getting started, or on-premise deployment, contact the Draftender team at hello@draftender.com.",
    },
    cta: {
      kicker: "Contact · Get started",
      title: "Want to learn more about Draftender?",
      body: "Email us to discuss purchase, quotes, on-premise deployment, or the tender you are preparing.",
      statusLine: "Officially launched — Draftender is now available.",
      primaryLabel: "Email the team",
      secondaryLabel: "Contact us",
    },
  },
  contact: {
    hero: {
      kicker: "Contact",
      title: "Contact us to purchase Draftender",
      lead: "To purchase, request a quote, ask about getting started, or discuss on-premise deployment, contact us by email, WeChat Work, or phone — email remains the preferred written channel.",
      statusLine: "Officially launched — Draftender is now available.",
    },
    email: {
      title: "Email us",
      body: "Email hello@draftender.com with your team and requirements. We will reply and discuss purchase, quotes, getting started, or on-premise deployment.",
      buttonLabel: "Email the team",
    },
    wechat: {
      title: "WeChat Work (WeCom)",
      body: "Add Draftender on WeChat Work to ask about purchase, quotes, or getting started.",
      scanLabel: "Scan to add us on WeChat Work for a consultation",
      alt: "Draftender WeChat Work QR code",
    },
    phone: {
      caption: "Purchase, quotes, and getting started",
    },
    channels: {
      title: "Contact channels",
      intro: "Reach us by email, WeChat Work, or phone for purchase, quotes, getting started, or on-premise deployment.",
    },
    include: {
      title: "Helpful details to share",
      body: "No formal format needed — these details help us understand your needs faster:",
      items: [
        "Your team or company name and city;",
        "The type of tender or industry you plan to respond to;",
        "The part you most want help with (reading the tender, deciding whether to bid, drafting, internal review, or final delivery);",
        "Approximate number of users and your preferred way or time to talk.",
      ],
    },
    privacy: {
      title: "About your contact information",
      body: "Information you choose to share by email, WeChat Work, phone, or in follow-up communication is used only to reply to your inquiry and handle purchase matters. It is not shared or sold, and you can request access or deletion at any time.",
      linkLabel: "Read the Privacy Policy",
    },
  },
  legal: {
    hero: {
      kicker: "Legal",
      title: "Privacy Policy and Terms of Use",
      lead: "This page explains how the Draftender website handles contact information you choose to provide, and the basic terms for using this website.",
      updatedLabel: "Last updated",
      updatedDate: "December 20, 2026",
    },
    controllerLabel: "Data controller:",
    controllerFallback:
      "Operated by the Draftender team — contact hello@draftender.com",
    controllerTemplate:
      "Draftender is operated by {company}. Contact: hello@draftender.com.",
    privacy: {
      id: "privacy",
      title: "Privacy Policy",
      intro:
        "This policy applies to this website (draftender.com) and the personal information you choose to provide when you contact us by email, WeChat Work, phone, or other channels.",
      sections: [
        {
          title: "What we collect",
          bullets: [
            "This is a static website. It has no account registration, forms, or newsletter, sets no cookies, and loads no analytics or advertising scripts; we do not automatically collect accounts, device profiles, or behavioral tracking data through the site.",
            "We receive your email address, name, team or company name, and inquiry details only when you choose to contact us by email (for example at hello@draftender.com), WeChat Work, or phone.",
          ],
        },
        {
          title: "How we use information",
          paragraphs: [
            "Information you provide is used only to reply to your inquiry, handle purchase, quote, or onboarding communication, and keep necessary correspondence records. We do not use it for marketing pushes or purposes unrelated to your inquiry.",
          ],
        },
        {
          title: "Sharing and selling",
          paragraphs: [
            "We do not sell your personal information or share it with third parties for their independent marketing. We do not disclose it to unrelated third parties except as needed to deliver a service you requested or as required by law.",
          ],
        },
        {
          title: "Retention",
          paragraphs: [
            "We retain correspondence information for 12 months after your last contact. After that period we delete or anonymize it unless a longer retention period is required by law.",
          ],
        },
        {
          title: "Access, correction, and deletion",
          paragraphs: [
            "You can contact us at hello@draftender.com to request access to, correction of, or deletion of contact information we hold about you. We will handle your request after verifying it.",
          ],
        },
        {
          title: "Cookies and analytics",
          paragraphs: [
            "The current version of this website installs no cookie-based analytics, advertising, or tracking tools and shows no cookie consent banner. If we introduce cookieless aggregate analytics or other processing in the future, we will update this policy first.",
          ],
        },
        {
          title: "Contact",
          paragraphs: [
            "For questions about this Privacy Policy or how we handle personal information, email hello@draftender.com.",
          ],
        },
      ],
    },
    terms: {
      id: "terms",
      title: "Terms of Use",
      intro: "By accessing or using this website, you confirm that you have read and agree to these basic terms.",
      sections: [
        {
          title: "Information only",
          paragraphs: [
            "This website describes Draftender and how it works. Content is for information only, may change as the product evolves, and is not a guarantee or promise of any specific project outcome, win result, or specific feature availability.",
          ],
        },
        {
          title: "Purchase and communication",
          paragraphs: [
            "Draftender is officially launched and now available. Purchase, quotes, onboarding, and the specific scope of service are governed by what you confirm with the Draftender team by email. The website does not list fixed prices and does not provide online payment or automatic onboarding.",
          ],
        },
        {
          title: "Intellectual property and trademarks",
          paragraphs: [
            "The Draftender name, logo, website copy, and page design belong to Draftender and may not be copied, modified, or used in misleading contexts without permission. Draftender™ is a trademark of Draftender.",
            "Third-party names, products, and services mentioned are trademarks or registered trademarks of their respective owners, used only for identification or reference, and do not imply any affiliation, partnership, or endorsement.",
          ],
        },
        {
          title: "Acceptable use",
          bullets: [
            "Do not use this website in ways that disrupt its operation, scrape at scale, or violate applicable law;",
            "Do not impersonate Draftender or misrepresent a relationship with us;",
            "Normal search and citation of publicly accessible pages (including by AI search and AI assistants) is permitted; please keep sources and the original meaning of facts intact.",
          ],
        },
        {
          title: "Changes to these terms",
          paragraphs: [
            "We may update this page as the product or law changes. Updates will be published here with a revised last-updated date. Continued use of this website constitutes acceptance of the updated terms.",
          ],
        },
        {
          title: "Contact",
          paragraphs: [
            "For questions about this website, privacy, or these terms, contact hello@draftender.com.",
          ],
        },
      ],
    },
  },
};
