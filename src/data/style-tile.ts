import type { Lang } from "./site";
import type { SheetSpecTable } from "./sheet";

export interface StyleTileSwatch {
  tag: string;
  name: string;
  token: string;
  color: string;
  desc: string;
}

export interface StyleTileStatus {
  label: string;
  token: string;
  color: string;
}

export interface StyleTileCopy {
  hero: { kicker: string; title: string; lead: string };
  summary: SheetSpecTable;
  direction: {
    kicker: string;
    title: string;
    intro: string;
    cards: { title: string; bullets: string[] }[];
    strip: { label: string; value: string }[];
  };
  palette: {
    kicker: string;
    title: string;
    intro: string;
    swatches: StyleTileSwatch[];
    statuses: StyleTileStatus[];
  };
  typography: {
    kicker: string;
    title: string;
    intro: string;
    stacks: { label: string; value: string }[];
    rows: { label: string; sample: string; className: string }[];
  };
  controls: {
    kicker: string;
    title: string;
    intro: string;
    buttonsTitle: string;
    primaryLabel: string;
    secondaryLabel: string;
    statusLine: string;
    linkLabel: string;
    emailLabel: string;
    tags: string[];
    statuses: { label: string; tone: string }[];
    note: string;
    fieldsTitle: string;
    fieldsNote: string;
    fieldLabel: string;
    fieldPlaceholder: string;
    focusLabel: string;
    focusValue: string;
    selectLabel: string;
    selectOptions: string[];
    checkLabel: string;
    checkDisabledLabel: string;
  };
  surfaces: {
    kicker: string;
    title: string;
    intro: string;
    spacingTitle: string;
    spacingScale: { value: number; width: number; height: number }[];
    spacingDefs: { term: string; desc: string }[];
    iconsTitle: string;
    iconsBody: string;
    iconsNote: string;
    iconCells: string[];
  };
  samples: {
    kicker: string;
    title: string;
    intro: string;
    requirement: {
      headLeft: string;
      headRight: string;
      columns: string[];
      rows: { id: string; summary: string; status: string; tone: string; source: string; hot?: boolean }[];
      meta: { label: string; tone?: string }[];
    };
    block: {
      headLeft: string;
      headRight: string;
      heading: string;
      body: string;
      meta: { label: string; tone?: string }[];
    };
  };
  register: { kicker: string; title: string; intro: string };
}

const zh: StyleTileCopy = {
  hero: {
    kicker: "Style Tile · 品牌视觉与界面规范",
    title: "Draftender 品牌视觉与界面规范",
    lead: "Draftender 的视觉语言来自工程招投标场景：以碳黑报头、纸白表单、安全琥珀黄重点标记、超大黑体标题与等宽表单标签，建立清楚、克制、可追溯的界面秩序。",
  },
  summary: {
    title: "视觉规范摘要",
    tag: "SPEC 07 · STYLE TILE",
    columns: ["项目", "内容"],
    rows: [
      ["视觉概念", "标函规格单 · Tender Spec Sheet"],
      ["色彩主调", "碳黑 / 纸白 / 安全琥珀黄"],
      ["字体气质", "超大黑体标题 + 等宽表单标签"],
      ["圆角与阴影", "0–2px 直角 · 无阴影"],
      ["图标规范", "Lucide · 24×24 · 2px · currentColor"],
    ],
  },
  direction: {
    kicker: "01 · Visual direction",
    title: "视觉方向：来自工程招投标表单的秩序感",
    intro:
      "投标文件封面、卷内目录、阶段登记表、表单编号与安全标识构成这套视觉的出发点：用直线、网格、色块与字号对比建立层级，让内容像一张连续填写的工作表单。",
    cards: [
      {
        title: "版面原则",
        bullets: [
          "整页是一张带线表单：2px 黑色栅格线、等宽表单元信息行、阶段登记表与五段文件流组成清楚的首屏结构。",
          "超大黑体标题 + 表单字段：标题接近招标公告与投标文件封面大字，购买信息放在登记表下方的表单盖章位。",
          "真实工作对象排成文件流：招标文件 → 要求清单 → 响应大纲 → 标书编制 → 定稿交付。",
          "零圆角、硬边框、无阴影：靠线、网格、色块与字号对比建立层级，不依赖卡片浮起或玻璃模糊。",
        ],
      },
      {
        title: "色彩来源",
        bullets: [
          "碳黑 #111213 + 纸白 #FFFFFF：来自投标文件封面、打印表单、开标一览表与黑色报头，保持黑白文书的干脆。",
          "安全琥珀黄 #FFC400：来自工程与施工招标封面、现场安全标识与高可见度标签，用于 CTA、当前阶段与重点标记。",
          "钢灰 #E8EAEB / #CFD4D7：来自表单填写区、表格表头与纸面留白，提供次级层次。",
          "状态色只用于状态字、边框与必要的小面积标识，并与文字双编码。",
        ],
      },
    ],
    strip: [
      { label: "首屏主导", value: "标函规格单 + 阶段登记表" },
      { label: "字体气质", value: "粗黑体 + 等宽表单标签" },
      { label: "色彩气质", value: "碳黑 / 纸白 / 安全琥珀黄" },
      { label: "圆角与阴影", value: "0–2px 直角 · 无阴影" },
      { label: "视觉来源", value: "工程招投标表单与安全标识" },
    ],
  },
  palette: {
    kicker: "02 · Color palette",
    title: "色板：碳黑、纸白与安全琥珀黄",
    intro:
      "主色组合是碳黑、纸白与琥珀黄；琥珀只做高可见度重点。状态色用于状态字、边框与小面积标识，不大面积铺底。",
    swatches: [
      { tag: "INK", name: "碳黑 Carbon", token: "#111213", color: "var(--black)", desc: "报头、标题、2px 表单线、黑底按钮；来自投标文件封面与黑白表单。" },
      { tag: "PAPER", name: "纸白 Paper", token: "#FFFFFF", color: "var(--white)", desc: "页面与登记表底；保持打印规格单的干脆。" },
      { tag: "AMBER", name: "安全琥珀黄 Signal Amber", token: "#FFC400", color: "var(--amber)", desc: "工程招标封面、安全标识与表单高亮；用于 CTA、当前阶段与重点标记。" },
      { tag: "FORM", name: "钢灰 Form Grey", token: "#E8EAEB", color: "var(--form-grey)", desc: "表单字段区、表头与次级表面。" },
      { tag: "TEXT", name: "石墨 Graphite", token: "#3D4348", color: "var(--graphite)", desc: "正文与说明，保持高对比。" },
      { tag: "RULE", name: "钢线 Steel Rule", token: "#CFD4D7", color: "var(--steel)", desc: "次级分隔线、填表虚线与低强调元素。" },
      { tag: "SOFT", name: "浅琥珀 Amber Tint", token: "#FFF1B8", color: "var(--amber-soft)", desc: "选中行与高亮底；保持文字为黑色。" },
      { tag: "BASE", name: "表单底 Form Base", token: "#F3F4F4", color: "var(--form-grey-2)", desc: "说明区与页面冷灰底，与纯白表单形成两层。" },
    ],
    statuses: [
      { label: "满足 / 确认", token: "#1D6B45", color: "var(--ok)" },
      { label: "待确认", token: "#8A5600", color: "var(--warn)" },
      { label: "风险 / 缺项", token: "#C3261E", color: "var(--err)" },
      { label: "人工判断 / 信息", token: "#1B4E9B", color: "var(--info)" },
    ],
  },
  typography: {
    kicker: "03 · Typography",
    title: "字体：超大黑体标题与等宽表单标签",
    intro:
      "标题使用 Helvetica Neue / Arial / PingFang SC 等高字重黑体，字段标签与编号使用等宽体，正文使用系统无衬线，保证中文长文可读。",
    stacks: [
      { label: "Display / Heading 黑体", value: '"Helvetica Neue" → "Arial" → "PingFang SC" → "Hiragino Sans GB" → "Microsoft YaHei", sans-serif' },
      { label: "UI Body 正文", value: '-apple-system → "SF Pro Text" → "PingFang SC" → "Microsoft YaHei", sans-serif' },
      { label: "Mono 表单标签", value: '"SF Mono" → "JetBrains Mono" → Menlo → Consolas, monospace' },
      { label: "排版基调", value: "大标题字距 -0.055em、行高 0.98；表单标签 9–10px 大写 / 等宽；中文正文 15px / 行高 1.75；重点用整块色底而不是堆叠加粗。" },
    ],
    rows: [
      { label: "Display · 黑体 90/0.98 · 800", sample: "AI 研判招标需求，智能起草投标书。", className: "style-type-display" },
      { label: "H2 · 黑体 40/1.08 · 800", sample: "从招标文件到可提交的投标书", className: "style-type-h2" },
      { label: "H3 · 18/1.35 · 800", sample: "要求清单 · 42 条 · 已确认 18", className: "style-type-h3" },
      { label: "Lead · UI 15/1.75", sample: "Draftender 是私有化部署的 AI 招投标响应工作台：把一份招标文件推进为可提交的投标书，数据不出外网，每一步都由人确认。", className: "style-type-lead" },
      { label: "Body / Doc · UI 13.5/1.8", sample: "3.2.2　投标人须提供近三年同类项目业绩证明，并加盖公章。来源：§3.2.2 · P42", className: "style-type-doc" },
      { label: "Small · 12/1.6 · muted", sample: "流程示意 · 示例数据（非真实客户） · 七阶段持续迭代中（in active development）", className: "style-type-small" },
      { label: "Mono · 10–10.5", sample: "FORM 00 · TENDER RESPONSE WORKSPACE · §3.2.2 · P42 · AVAILABLE", className: "style-type-mono" },
    ],
  },
  controls: {
    kicker: "04 · Controls",
    title: "控件：直角、硬边框与高对比焦点",
    intro:
      "按钮与表单控件统一 2px 黑边、0–2px 圆角、无阴影；焦点态使用 4px 琥珀色偏移块。输入框、下拉与复选控件为界面规范示例，官网当前不设表单。",
    buttonsTitle: "Buttons & Links",
    primaryLabel: "联系我们购买",
    secondaryLabel: "查看产品介绍",
    statusLine: "已正式发布 · 现已可用",
    linkLabel: "阅读隐私政策",
    emailLabel: "hello@draftender.com",
    tags: ["当前阶段 · 03 招标解读", "§3.2.2 · P42", "七阶段人机协同"],
    statuses: [
      { label: "满足", tone: "ok" },
      { label: "待确认", tone: "warn" },
      { label: "风险", tone: "err" },
      { label: "人工判断", tone: "info" },
    ],
    note: "主按钮：琥珀底黑字 2px 黑边；悬停反转黑底琥珀字。次级按钮白底黑边；文字链接黑字 + 2px 琥珀下划线。",
    fieldsTitle: "Input & selection examples",
    fieldsNote: "表单控件样式示例；当前官网为静态站点，不设站内表单。",
    fieldLabel: "检索要求清单",
    fieldPlaceholder: "例如：业绩 / 保证金 / 3.2.2",
    focusLabel: "焦点态",
    focusValue: "§3.2.2 · P42 · 项目负责人",
    selectLabel: "登记表筛选",
    selectOptions: ["全部 42 条要求", "仅未确认"],
    checkLabel: "仅看未确认的要求",
    checkDisabledLabel: "仅看风险项",
  },
  surfaces: {
    kicker: "05 · Surfaces, spacing & icons",
    title: "表面与间距：连续表单网格，不堆圆角卡片",
    intro:
      "内容最大宽度 1320px；栅格 12 列 / 0–20px；模块之间用 1–2px 黑线连接，卡片表面就是白纸与钢灰格，无圆角阴影。窄屏按表单顺序纵向展开，文件流折叠为 2 列。",
    spacingTitle: "间距刻度（4px 基准）与圆角",
    spacingScale: [
      { value: 4, width: 8, height: 22 },
      { value: 8, width: 16, height: 26 },
      { value: 12, width: 24, height: 30 },
      { value: 16, width: 32, height: 34 },
      { value: 24, width: 48, height: 38 },
      { value: 36, width: 72, height: 42 },
      { value: 48, width: 96, height: 46 },
      { value: 64, width: 128, height: 50 },
    ],
    spacingDefs: [
      { term: "圆角", desc: "0px 表单 / 表格 / 按钮；仅徽标约 1px，整体保持直角" },
      { term: "描边", desc: "主结构 2px #111213；次级 1px #111213；辅助 1px #CFD4D7" },
      { term: "阴影", desc: "无投影、无模糊；选中用 #FFC400 整块底色或 #FFF1B8 高亮行" },
      { term: "断点", desc: "1180px / 1080px / 980px / 640px；主要版式在 1080px 与 640px 折叠，文件流窄屏折为 2 列" },
      { term: "区块节奏", desc: "首屏表单 28px 内边距；说明区 52px 上下；密度偏高但行距足够" },
    ],
    iconsTitle: "图标规范",
    iconsBody:
      "Lucide（lucide.dev，ISC 许可，可商用）：24×24 栅格、圆头圆角、线框、currentColor；线宽统一 2px，常用 20px，按钮 / 行内 16px，导航 24px。默认黑色，状态图标仅在状态色上下文使用，并与文字双编码。",
    iconsNote: "无装饰插画；文档、表格与表单线本身是视觉主体。",
    iconCells: ["doc", "table", "check", "risk", "source", "draft", "assess", "mail"],
  },
  samples: {
    kicker: "06 · Content samples",
    title: "真实内容组合：要求清单与内容块",
    intro:
      "页面中的列表与写作单元使用 Draftender 的真实字段：要求来源页码、应标评估、内容块撰写者、置信度、完整度与来源。以下为示例数据。",
    requirement: {
      headLeft: "要求清单 · 招标解读（03）",
      headRight: "42 条 · 示例数据",
      columns: ["#", "要求摘要", "应标评估", "来源"],
      rows: [
        { id: "01", summary: "独立承担民事责任能力", status: "满足", tone: "ok", source: "§3.2.1 · P42" },
        { id: "03", summary: "近三年同类项目业绩证明", status: "满足", tone: "ok", source: "§3.2.3 · P42", hot: true },
        { id: "05", summary: "项目负责人及团队配置", status: "待确认", tone: "warn", source: "§3.2.5 · P43" },
        { id: "11", summary: "投标保证金截止前到账", status: "风险", tone: "err", source: "§3.2.4 · P42" },
      ],
      meta: [
        { label: "凭据：资料库 · 近三年同类项目业绩（P.12）" },
        { label: "人工确认", tone: "ok" },
        { label: "未改动 AI 建议" },
      ],
    },
    block: {
      headLeft: "标书编制 · 章节 4.2 技术方案",
      headRight: "内容块 · 待确认",
      heading: "4.2.1 项目组织与质量保障",
      body: "本项目按里程碑与质量门禁组织交付，项目经理对进度、人员配置与成果复核负责；各阶段交付物经内部评审确认后进入下一节点。",
      meta: [
        { label: "撰写者：AI 撰写 · 待确认" },
        { label: "置信度 78%", tone: "warn" },
        { label: "完整度 80%" },
        { label: "来源已验证", tone: "ok" },
        { label: "§3.2.2 · P42" },
      ],
    },
  },
  register: {
    kicker: "07 · Spec-sheet samples",
    title: "标函规格单样例：七阶段登记表与文件流",
    intro:
      "七阶段登记表与五段文件流把真实工作对象排成可扫描的表单：招标文件 → 要求清单 → 响应大纲 → 标书编制 → 定稿交付。",
  },
};

const en: StyleTileCopy = {
  hero: {
    kicker: "Style Tile · Brand & Interface Guidelines",
    title: "Draftender Style Tile — Brand & Interface Guidelines",
    lead: "Draftender's visual language draws from engineering and procurement tender documents: carbon-black mastheads, paper-white forms, signal-amber highlights, oversized display type, and monospaced form labels for a clear, restrained interface.",
  },
  summary: {
    title: "Visual guideline summary",
    tag: "SPEC 07 · STYLE TILE",
    columns: ["Field", "Detail"],
    rows: [
      ["Visual concept", "Tender Spec Sheet"],
      ["Palette", "Carbon black / paper white / signal amber"],
      ["Typography", "Oversized display type + monospaced form labels"],
      ["Radius & shadow", "0–2px square corners · no shadows"],
      ["Icons", "Lucide · 24×24 · 2px · currentColor"],
    ],
  },
  direction: {
    kicker: "01 · Visual direction",
    title: "Visual direction: order from tender forms and safety signage",
    intro:
      "Tender document covers, volume contents pages, stage registers, form numbers, and safety signage set the starting point: ruled lines, grids, color blocks, and scale contrast create hierarchy so content reads like one continuous working form.",
    cards: [
      {
        title: "Layout principles",
        bullets: [
          "The page is one ruled form: 2px black grid lines, a monospaced form meta row, a stage register, and a five-part file flow form the opening structure.",
          "Oversized display headings + form fields: headings sit close to tender notice and bid cover scale; purchase information sits in a form seal block below the register.",
          "Real work objects form the file flow: tender document → requirement list → response outline → bid drafting → final delivery.",
          "Square corners, hard borders, no shadows: hierarchy comes from lines, grids, color blocks, and type scale rather than floating cards or blur.",
        ],
      },
      {
        title: "Color origins",
        bullets: [
          "Carbon black #111213 + paper white #FFFFFF: from bid covers, printed forms, bid summary sheets, and black mastheads — crisp like documentary paperwork.",
          "Signal amber #FFC400: from engineering and construction tender covers, site safety markings, and high-visibility labels; used for CTAs, the current stage, and key highlights.",
          "Steel greys #E8EAEB / #CFD4D7: from form fill areas, table headers, and paper margins, providing secondary layers.",
          "Status colors stay on status text, borders, and small indicators, always paired with words.",
        ],
      },
    ],
    strip: [
      { label: "Opening anchor", value: "Tender Spec Sheet + stage register" },
      { label: "Type character", value: "Heavy display + mono form labels" },
      { label: "Color character", value: "Carbon black / paper white / signal amber" },
      { label: "Radius & shadow", value: "0–2px square corners · no shadows" },
      { label: "Visual source", value: "Engineering tender forms and safety signage" },
    ],
  },
  palette: {
    kicker: "02 · Color palette",
    title: "Color palette: carbon black, paper white, and signal amber",
    intro:
      "The primary combination is carbon black, paper white, and amber; amber marks high-visibility emphasis only. Status colors appear on status text, borders, and small indicators rather than large fills.",
    swatches: [
      { tag: "INK", name: "Carbon", token: "#111213", color: "var(--black)", desc: "Mastheads, headings, 2px form rules, dark buttons; drawn from bid covers and black-and-white forms." },
      { tag: "PAPER", name: "Paper White", token: "#FFFFFF", color: "var(--white)", desc: "Page and register background; crisp like a printed specification sheet." },
      { tag: "AMBER", name: "Signal Amber", token: "#FFC400", color: "var(--amber)", desc: "Engineering tender covers, safety markings, and form highlights; used for CTAs, the current stage, and key emphasis." },
      { tag: "FORM", name: "Form Grey", token: "#E8EAEB", color: "var(--form-grey)", desc: "Form field areas, table headers, and secondary surfaces." },
      { tag: "TEXT", name: "Graphite", token: "#3D4348", color: "var(--graphite)", desc: "Body copy and notes with strong contrast." },
      { tag: "RULE", name: "Steel Rule", token: "#CFD4D7", color: "var(--steel)", desc: "Secondary dividers, dashed form rules, and low-emphasis elements." },
      { tag: "SOFT", name: "Amber Tint", token: "#FFF1B8", color: "var(--amber-soft)", desc: "Selected rows and highlight backgrounds; text stays black." },
      { tag: "BASE", name: "Form Base", token: "#F3F4F4", color: "var(--form-grey-2)", desc: "Cool grey base for guideline sections, layered under white forms." },
    ],
    statuses: [
      { label: "Met / Confirmed", token: "#1D6B45", color: "var(--ok)" },
      { label: "Pending", token: "#8A5600", color: "var(--warn)" },
      { label: "Risk / Missing", token: "#C3261E", color: "var(--err)" },
      { label: "Human judgment / Info", token: "#1B4E9B", color: "var(--info)" },
    ],
  },
  typography: {
    kicker: "03 · Typography",
    title: "Typography: oversized display headings and monospaced form labels",
    intro:
      "Headings use heavy sans faces from Helvetica Neue, Arial, and PingFang SC; field labels and numbers use a monospaced face; body copy uses the system sans for readable long Chinese text.",
    stacks: [
      { label: "Display / Heading", value: '"Helvetica Neue" → "Arial" → "PingFang SC" → "Hiragino Sans GB" → "Microsoft YaHei", sans-serif' },
      { label: "UI Body", value: '-apple-system → "SF Pro Text" → "PingFang SC" → "Microsoft YaHei", sans-serif' },
      { label: "Mono form labels", value: '"SF Mono" → "JetBrains Mono" → Menlo → Consolas, monospace' },
      { label: "Typographic tone", value: "Display tracking -0.055em, line-height 0.98; form labels 9–10px uppercase / mono; Chinese body 15px / line-height 1.75; emphasis uses solid color blocks rather than stacked bold." },
    ],
    rows: [
      { label: "Display · 90/0.98 · 800", sample: "AI assesses the tender. Drafts the bid.", className: "style-type-display" },
      { label: "H2 · 40/1.08 · 800", sample: "From tender document to a submission-ready bid", className: "style-type-h2" },
      { label: "H3 · 18/1.35 · 800", sample: "Requirement list · 42 items · 18 confirmed", className: "style-type-h3" },
      { label: "Lead · UI 15/1.75", sample: "Draftender is an on-premise AI tender-response workspace: it turns a tender document into a submission-ready bid, your data never leaves your network, and every step is confirmed by a person.", className: "style-type-lead" },
      { label: "Body / Doc · UI 13.5/1.8", sample: "3.2.2　The bidder shall provide evidence of comparable projects from the last three years, stamped with the company seal. Source: §3.2.2 · P42", className: "style-type-doc" },
      { label: "Small · 12/1.6 · muted", sample: "Workflow illustration · sample data (not a real customer) · seven-stage workflow in active development", className: "style-type-small" },
      { label: "Mono · 10–10.5", sample: "FORM 00 · TENDER RESPONSE WORKSPACE · §3.2.2 · P42 · AVAILABLE", className: "style-type-mono" },
    ],
  },
  controls: {
    kicker: "04 · Controls",
    title: "Controls: square corners, hard borders, and high-contrast focus",
    intro:
      "Buttons and form controls share 2px black borders, 0–2px corners, and no shadows; focus uses a 4px offset amber block. Inputs, selects, and checkboxes are guideline examples — the current official site has no on-site forms.",
    buttonsTitle: "Buttons & Links",
    primaryLabel: "Email the team",
    secondaryLabel: "Explore the product",
    statusLine: "Officially launched · Now available",
    linkLabel: "Read the Privacy Policy",
    emailLabel: "hello@draftender.com",
    tags: ["Current stage · 03 Tender interpretation", "§3.2.2 · P42", "Seven-stage human-in-the-loop"],
    statuses: [
      { label: "Met", tone: "ok" },
      { label: "Pending", tone: "warn" },
      { label: "Risk", tone: "err" },
      { label: "Human judgment", tone: "info" },
    ],
    note: "Primary button: amber fill, black text, 2px black border; hover inverts to black with amber text. Secondary button: white with black border. Text link: black with a 2px amber underline.",
    fieldsTitle: "Input & selection examples",
    fieldsNote: "Form control style examples; the current official site is static and has no on-site forms.",
    fieldLabel: "Search requirements",
    fieldPlaceholder: "For example: track record / deposit / 3.2.2",
    focusLabel: "Focus state",
    focusValue: "§3.2.2 · P42 · Project manager",
    selectLabel: "Register filter",
    selectOptions: ["All 42 requirements", "Unconfirmed only"],
    checkLabel: "Show unconfirmed requirements only",
    checkDisabledLabel: "Show risk items only",
  },
  surfaces: {
    kicker: "05 · Surfaces, spacing & icons",
    title: "Surfaces and spacing: one continuous form grid",
    intro:
      "Content max-width is 1320px; a 12-column grid with 0–20px gutters; modules connect with 1–2px black rules, and card surfaces are paper white and steel-grey cells without rounded corners or shadows. On narrow screens the layout stacks like a form and the file flow folds into two columns.",
    spacingTitle: "Spacing scale (4px base) and corners",
    spacingScale: [
      { value: 4, width: 8, height: 22 },
      { value: 8, width: 16, height: 26 },
      { value: 12, width: 24, height: 30 },
      { value: 16, width: 32, height: 34 },
      { value: 24, width: 48, height: 38 },
      { value: 36, width: 72, height: 42 },
      { value: 48, width: 96, height: 46 },
      { value: 64, width: 128, height: 50 },
    ],
    spacingDefs: [
      { term: "Radius", desc: "0px for forms, tables, and buttons; badges around 1px — square corners throughout" },
      { term: "Borders", desc: "Primary structure 2px #111213; secondary 1px #111213; auxiliary 1px #CFD4D7" },
      { term: "Shadow", desc: "No drop shadows or blur; selection uses a solid #FFC400 fill or #FFF1B8 highlight row" },
      { term: "Breakpoints", desc: "1180px / 1080px / 980px / 640px; main layouts fold at 1080px and 640px, with the file flow folding into two columns on narrow screens" },
      { term: "Section rhythm", desc: "Opening form uses 28px padding; guideline sections use 52px top and bottom; dense but with generous line height" },
    ],
    iconsTitle: "Icon guidelines",
    iconsBody:
      "Lucide (lucide.dev, ISC license, free for commercial use): 24×24 grid, rounded caps and joins, line art, currentColor; uniform 2px stroke, 20px default, 16px in buttons / inline, 24px in navigation. Default black; status icons appear only in status-color contexts and always pair with text.",
    iconsNote: "No decorative illustrations; documents, tables, and form rules are the visual subject.",
    iconCells: ["doc", "table", "check", "risk", "source", "draft", "assess", "mail"],
  },
  samples: {
    kicker: "06 · Content samples",
    title: "Real content combinations: requirement list and content block",
    intro:
      "Lists and writing units on the site use real Draftender fields: source page references, compliance assessment, content block author, confidence, completeness, and sources. The following values are sample data.",
    requirement: {
      headLeft: "Requirement list · Tender interpretation (03)",
      headRight: "42 items · Sample data",
      columns: ["#", "Requirement summary", "Assessment", "Source"],
      rows: [
        { id: "01", summary: "Independent civil liability capacity", status: "Met", tone: "ok", source: "§3.2.1 · P42" },
        { id: "03", summary: "Comparable project evidence from the last three years", status: "Met", tone: "ok", source: "§3.2.3 · P42", hot: true },
        { id: "05", summary: "Project manager and team composition", status: "Pending", tone: "warn", source: "§3.2.5 · P43" },
        { id: "11", summary: "Bid deposit arrives before the deadline", status: "Risk", tone: "err", source: "§3.2.4 · P42" },
      ],
      meta: [
        { label: "Evidence: document library · comparable project record (P.12)" },
        { label: "Human confirmed", tone: "ok" },
        { label: "AI suggestion unchanged" },
      ],
    },
    block: {
      headLeft: "Bid drafting · Section 4.2 Technical approach",
      headRight: "Content block · Pending",
      heading: "4.2.1 Project organization and quality assurance",
      body: "Delivery is organized around milestones and quality gates. The project manager owns schedule, staffing, and deliverable review; each stage enters the next node after internal review confirmation.",
      meta: [
        { label: "Author: AI draft · Pending" },
        { label: "Confidence 78%", tone: "warn" },
        { label: "Completeness 80%" },
        { label: "Source verified", tone: "ok" },
        { label: "§3.2.2 · P42" },
      ],
    },
  },
  register: {
    kicker: "07 · Spec-sheet samples",
    title: "Spec-sheet samples: seven-stage register and file flow",
    intro:
      "The seven-stage register and five-part file flow arrange real work objects into a scannable form: tender document → requirement list → response outline → bid drafting → final delivery.",
  },
};

export const styleTileCopy: Record<Lang, StyleTileCopy> = { zh, en };
