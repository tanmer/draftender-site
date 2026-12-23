import type { SiteContent } from "./types";

export const contentZh: SiteContent = {
  lang: "zh",
  htmlLang: "zh-CN",
  brand: {
    subtitle: "AI 招投标响应工作台",
    statusLine: "Draftender 已正式发布、现已可用。",
    statusShort: "已正式发布 · 现已可用",
  },
  meta: {
    home: {
      title: "Draftender — 私有化部署的 AI 招投标响应工作台｜数据不出外网",
      description:
        "Draftender 是私有化部署的 AI 招投标响应工作台：AI 研判招标需求，智能起草投标书，把一份招标文件推进为可提交的投标书，每条要求有覆盖、每个事实可溯源、每一步由人确认。数据不出外网，已正式发布、现已可用，欢迎联系我们购买。",
    },
    product: {
      title: "产品介绍 — 私有化部署的七阶段人机协同｜Draftender",
      description:
        "了解私有化部署的 Draftender 如何用七阶段人机协同工作流，从项目建档、投前评估、招标解读、响应大纲、标书编制、内部评审到定稿交付，数据不出外网，帮助企业投标团队读透招标文件并起草可提交的投标书。",
    },
    glossary: {
      title: "术语表 — 招标与投标响应术语｜Draftender",
      description:
        "Draftender 术语表：解释 tender、招标文件、投前评估、要求清单、响应大纲、格式文件、内容块、来源、内部评审与定稿交付等招投标与 AI 辅助写作术语。",
    },
    faq: {
      title: "常见问题 — 私有化部署、购买、使用与隐私｜Draftender",
      description:
        "Draftender 常见问题：什么是私有化部署、数据会上传到你们那里吗、现在可以使用吗、如何购买与获取报价、七阶段如何人机协同、内容是否有出处、导出格式与网站隐私。",
    },
    about: {
      title: "关于 Draftender — 私有化部署与名字由来｜AI 招投标响应工作台",
      description:
        "关于 Draftender：为什么做私有化部署的 AI 招投标响应工作台，让写标书阶段的企业核心资料留在自有服务器与内网；Draftender = draft + tender 共用字母 t 的名字由来、产品原则与运营主体。",
    },
    contact: {
      title: "联系我们购买 — Draftender 已正式发布、现已可用",
      description:
        "联系 Draftender 咨询私有化部署、购买、获取报价或开通：发送邮件至 hello@draftender.com。Draftender 已正式发布、现已可用。",
    },
    legal: {
      title: "法律与隐私 — 隐私政策与使用条款｜Draftender",
      description:
        "Draftender 官网隐私政策与使用条款：我们收集什么、信息用途、保留期 12 个月、不共享不出售、查阅删除权与联系方式。",
    },
    "style-tile": {
      title: "Draftender 品牌视觉与界面规范 — Style Tile",
      description:
        "Draftender 品牌视觉与界面规范 Style Tile：碳黑、纸白与安全琥珀黄的色板来源，字体层级，按钮与状态控件，表面与间距，Lucide 2px 图标规范，以及七阶段登记表与文件流样例。",
    },
    "solution-ai-bid-writing": {
      title: "AI 写标书 — 招标文件解读与分章起草可核对 | Draftender",
      description:
        "Draftender 的 AI 写标书方案：先把招标文件逐条解读成带原文出处的要求清单，再搭响应大纲、分章起草投标文件、做内部评审并按招标顺序导出定稿。私有化部署，数据不出外网，每一步由人确认。",
    },
    "solution-private-deployment": {
      title: "私有化部署标书方案 — AI 招投标 · 数据不出外网 | Draftender",
      description:
        "Draftender 私有化部署标书方案：部署在企业自己的服务器或内网，AI 招投标工作台的数据不出外网，资质、财务、人员、业绩、报价、合同等核心资料留在自己手里。了解部署方式、适合团队与能力边界。",
    },
    "solution-pre-bid-assessment": {
      title: "投前评估与投标工作流 — 先判断能不能投再写标书 | Draftender",
      description:
        "Draftender 投前评估与投标工作流：先用资格准入与绝对投标截止等硬门槛判断能不能投，再读招标要求、搭响应大纲、写标书、做内部评审并交付定稿；七阶段人机协同，每一步都有可确认产出。",
    },
    share: {
      title: "分享素材中心 — Draftender 朋友圈卡片与文案",
      description:
        "Draftender 分享素材中心：6 张 B 方向朋友圈卡片，提供 1080×1440 PNG、SVG 源文件与朋友圈文案，供团队与伙伴取用。",
    },
  },
  nav: [
    { label: "首页", key: "home" },
    { label: "产品", key: "product" },
    { label: "术语", key: "glossary" },
    { label: "常见问题", key: "faq" },
    { label: "关于", key: "about" },
    { label: "联系我们", key: "contact" },
  ],
  ui: {
    skip: "跳到主内容",
    mainNavAria: "主导航",
    langSwitchAria: "语言切换",
    langZh: "中文",
    langEn: "EN",
    headerCta: "联系我们购买",
    footerBlurb:
      "私有化部署，数据不出外网。读懂招标文件，理解每一条要求，起草投标书。Draftender — AI 招投标响应工作台。",
    footerColumns: [
      {
        title: "产品",
        links: [
          { label: "产品介绍", key: "product" },
          { label: "术语表", key: "glossary" },
        ],
      },
      {
        title: "资源",
        links: [
          { label: "常见问题", key: "faq" },
          { label: "关于我们", key: "about" },
          { label: "AI 写标书方案", key: "solution-ai-bid-writing" },
          { label: "私有化部署标书方案", key: "solution-private-deployment" },
          { label: "投前评估与投标工作流", key: "solution-pre-bid-assessment" },
          { label: "品牌视觉规范", key: "style-tile" },
          { label: "分享素材中心", href: "/share/" },
          { label: "llms.txt（机器可读）", href: "/llms.txt" },
        ],
      },
      {
        title: "联系",
        links: [
          { label: "联系我们购买", key: "contact" },
          { label: "hello@draftender.com", mailto: true },
        ],
      },
      {
        title: "法律",
        links: [
          { label: "法律与隐私", key: "legal" },
          { label: "隐私政策", key: "legal", anchor: "privacy" },
          { label: "使用条款", key: "legal", anchor: "terms" },
        ],
      },
    ],
    footerCopyright: "© 2026 Draftender™. All rights reserved.",
    footerTrademarkNote:
      "Draftender™ 是 Draftender 的商标。文中提及的第三方名称、产品或服务均为其各自权利人的商标或注册商标。",
    onThisPage: "本页内容",
    backHome: "返回首页",
    emailLabel: "邮箱",
    wechatLabel: "企业微信",
    phoneLabel: "联系电话",
    companyLabel: "运营主体",
  },
  home: {
    hero: {
      kicker: "私有化部署 · 数据不出外网",
      titleHtml: "<span class=\"hl-box\">AI</span> 研判招标需求，<br>智能起草<span class=\"hl-box\">投标书</span>。",
      leadHtml:
        "Draftender 是一款私有化部署的 AI 招投标响应工作台：部署在企业自己的服务器与内网，数据不出外网，把一份招标文件推进为可提交的投标书——每一条要求都有覆盖，每一个事实都可溯源，每一步都由人确认。<strong>Draftender 已正式发布、现已可用</strong>，欢迎联系我们购买或咨询开通。",
      primaryLabel: "联系我们购买",
      secondaryLabel: "查看产品介绍",
      meta: ["私有化部署 · 数据不出外网", "七阶段人机协同", "关键事实可溯源", "每一步由人确认"],
      statusLine: "Officially launched — Draftender is now available.",
      card: {
        title: "WORKFLOW · 七阶段人机协同",
        verbs: [
          { term: "读", label: "Read", key: true },
          { term: "评", label: "Assess", key: false },
          { term: "写", label: "Draft", key: true },
          { term: "审", label: "Review", key: false },
          { term: "交", label: "Deliver", key: false },
        ],
        steps: [
          { num: "01", name: "项目建档", out: "项目总览 + 招标文件" },
          { num: "02", name: "投前评估", out: "门槛检查单 + 评估结果" },
          { num: "03", name: "招标解读", out: "要求清单 + 应标结论" },
          { num: "04", name: "响应大纲", out: "确认版大纲 + 格式文件清单" },
          { num: "05", name: "标书编制", out: "章节内容块 + 表单" },
          { num: "06", name: "内部评审", out: "评审结果 + 问题清单" },
          { num: "07", name: "定稿交付", out: "Word / PDF + 签章位置清单" },
        ],
        foot: "流程示意 · 七阶段工作流持续迭代中（in active development）",
      },
    },
    demo: {
      kicker: "Product demo · 标书任务动画",
      title: "一份 144 页招标文件，拆成可核对的任务。",
      lead: "用七行任务看清 Draftender 的工作方式：从 144 页招标文件的第 76 页评分表出发，拆出 7 条解读与 12 条要求，把商务标、技术标分头写成带来源的内容块，检查通过后按招标顺序组装并导出 PDF。每条要求有覆盖，每段正文能回到原句，每一步由人确认。",
      note: "示例数据 · 144 页招标文件拆解为七行任务；每条要求可回溯原文，每段正文由人确认。",
      iframeTitle: "Draftender 标书任务动画：一份 144 页招标文件，拆成可核对的任务",
    },
    pains: {
      kicker: "Why Draftender · 六个卡点与数据暴露风险",
      title: "标书难，不只难在写；核心资料还怕出内网。",
      intro:
        "从读到交，团队反复读原文、抄要求、对来源、改稿件；写标书阶段还会集中暴露资质、财务、人员、业绩、报价、合同等核心资料，通用在线工具往往让企业担心数据出外网。Draftender 把每个卡点放回同一条可确认的链路，并以私有化部署让数据留在企业内网。",
      items: [
        {
          icon: "doc",
          title: "读不完",
          body: "招标文件动辄几百页，资格、废标、评分、技术参数散在不同章节，短时间内很难读全。",
        },
        {
          icon: "scale",
          title: "判断慢",
          body: "能不能应标、缺什么、风险在哪，往往写到一半才发现；投前评估先把资格准入与投标截止这些硬门槛摆出来。",
        },
        {
          icon: "list",
          title: "写不全",
          body: "同一份招标要求要抄进不同章节，漏一条就可能废标；要求清单、响应大纲与覆盖关系把要求和章节绑在一起。",
        },
        {
          icon: "link",
          title: "写不准",
          body: "企业事实、证书、业绩、人员信息散在资料库和知识库里；内容块带来源、置信度与完整度，关键事实能点回原文。",
        },
        {
          icon: "pen",
          title: "改不动",
          body: "AI 一次产出整本内容并不可控，人改过的内容又怕被覆盖；AI 修改人改过的内容走三方对照，不静默覆盖。",
        },
        {
          icon: "review",
          title: "评不了",
          body: "提交前缺少统一评审标准与可定位的问题清单；内部评审按评分办法与内审标准检查、打分，并定位到章节和原文。",
        },
      ],
    },
    workflow: {
      kicker: "How it works · 七阶段",
      title: "一个工作台，七阶段人机协同。",
      intro:
        "从项目建档到定稿交付，每一步都有可确认的产出；AI 先行出建议与草稿，人审核采纳后才进入正式内容。",
      phases: ["读", "评", "写", "审", "交"],
      stages: [
        { num: "01", name: "项目建档", out: "项目总览 + 招标文件" },
        { num: "02", name: "投前评估", out: "门槛检查单 + 评估结果" },
        { num: "03", name: "招标解读", out: "要求清单 + 应标结论" },
        { num: "04", name: "响应大纲", out: "确认版大纲 + 格式文件清单" },
        { num: "05", name: "标书编制", out: "章节内容块 + 表单 / 偏离表 / 报价表" },
        { num: "06", name: "内部评审", out: "评审结果 + 问题清单" },
        { num: "07", name: "定稿交付", out: "Word / PDF + 签章位置清单 + 归档" },
      ],
      note: "工作流在私有化部署环境中运行，数据不出企业内网；七阶段工作流与相关能力持续迭代中（in active development）；Draftender 已正式发布、现已可用。",
      linkLabel: "查看产品详情",
    },
    principles: {
      kicker: "Principles · 协作方式",
      title: "人确认是主路径，问题只提示、不替你决定。",
      intro: "Draftender 是部署在企业自有环境的投标团队辅助系统，不是替代投标人的自动流程；数据不出外网，人确认是主路径。",
      items: [
        {
          num: "01",
          title: "AI 先行，人确认后生效",
          body: "解读清单、响应大纲、章节、评审标准与评审结论都要人确认；AI 写入先进入待确认建议或草稿，确认后才进正式内容。",
        },
        {
          num: "02",
          title: "处处可溯源",
          body: "关键事实必须能点回招标原文、知识点或资料文件；内容块挂来源；AI 生成的无来源事实最高按 40% 置信度处理，并列为评审问题。",
        },
        {
          num: "03",
          title: "按招标文件的格式和顺序",
          body: "不自行发明格式或改变规定章节顺序；格式文件按确认版清单和招标模板结构填写，定稿按封面、目录页、索引、格式文件、正文、附件组装。",
        },
        {
          num: "04",
          title: "问题只提示，不替你做决定",
          body: "阶段推进、定稿生成与导出都不做内容硬门禁；缺项、未确认、风险与偏离只展示提醒与问题清单，由团队判断并负责。",
        },
      ],
    },
    origin: {
      kicker: "Name origin · 名字由来",
      exact:
        "Draftender = draft + tender, sharing one t — read the tender, understand every requirement, and draft the bid.",
      local:
        "Draftender = draft + tender，共用字母 t —— 读懂招标文件，理解每一条要求，起草投标书。",
      body: "tender 在英式英语里指需要响应的招标文件，draft 是起草投标书。把两个词共用的 t 合在一起，就是读标、理解要求、写标的顺序；固定副标题「AI 招投标响应工作台 / AI tender-response workspace」帮助消除歧义。",
      linkLabel: "在关于页读完整名字由来",
    },
    cta: {
      kicker: "Contact · 联系我们",
      title: "准备好把下一份招标文件交给 Draftender？",
      body: "购买、获取报价、开通或私有化部署咨询，请直接发邮件联系我们；我们会在收到后回复。",
      statusLine: "Draftender 已正式发布、现已可用。",
      primaryLabel: "联系我们购买",
      secondaryLabel: "查看联系我们",
    },
  },
  product: {
    hero: {
      kicker: "Product · 私有化部署",
      title: "从招标文件到可提交的投标书",
      lead: "Draftender 是一款私有化部署的 AI 招投标响应工作台：部署在企业自己的服务器或内网，数据不出外网，企业核心资料留在自己手里。它围绕一份招标文件组织投标响应工作：先读懂要求并判断能不能投，再搭大纲、按章起草、内部评审、按招标规定顺序组装定稿。每一步都有可确认的产出，AI 先行、人确认后生效。",
      statusLine: "Draftender 已正式发布、现已可用。",
    },
    workflow: {
      kicker: "How it works · 七阶段",
      title: "七个阶段，从项目建档到定稿交付。",
      intro:
        "每个阶段都有输入、主要动作与最小可确认产物；阶段推进只提醒不硬拦，允许回看与回改，上游变化会标记下游已过期。",
      phases: ["读", "评", "写", "审", "交"],
      stages: [
        {
          num: "01",
          phase: "读",
          name: "项目建档",
          summary: "记录投哪个项目、用哪份招标文件、什么时候截标。",
          actions: [
            "关联主招标文件，补充澄清 / 补遗与模板文件；文件可以后补。",
            "记录项目概览 10 项；「从招标文件填写」只抽概览字段并带页码引用，AI 写入先成待确认草稿，确认后生效。",
            "建档确认后可发起 AI 智能分析，为后续阶段准备预分析稿。",
          ],
          output: "项目总览：招标文件 + 概览 10 项 + 澄清 / 补遗",
        },
        {
          num: "02",
          phase: "评",
          name: "投前评估",
          summary: "先判断硬门槛：这个标能不能投、缺什么。",
          actions: [
            "AI 自动研判资格准入与绝对投标截止两类硬门槛，事实来自任务选定的标准答案库。",
            "投标主体可填多个（含联合体）；结论由门槛判定派生，人只改判、补资料或点「重新判定」。",
            "评估结果不阻断后续解读：即使结论为「不建议投」，也可以手动进入招标解读。",
          ],
          output:
            "投前评估卡：门槛检查单 + 评估结果（建议投 / 待人工研判 / 不建议投 / 资料不足·挂起）",
        },
        {
          num: "03",
          phase: "读",
          name: "招标解读",
          summary: "把招标文件拆成要求清单，逐项判断能不能满足。",
          actions: [
            "AI 逐评分项抽取评标办法，要求清单中的每条要求都挂招标原文，可搜索、筛选与分类切片。",
            "逐项在抽屉里做应标评估并确认；「满足」可挂知识库或资料文件依据，缺依据只提示并保留人工判断。",
            "由人确认应标评估、要求清单与应标结论（建议应标 / 有条件应标 / 不建议应标）。",
          ],
          output: "要求清单 + 应标结论",
        },
        {
          num: "04",
          phase: "写",
          name: "响应大纲",
          summary: "定投标书的结构、每章写什么，以及格式文件清单与顺序。",
          actions: [
            "先抽取并确认格式文件清单（名称 / 顺序 / 签章 / 模板），区分格式文件、正文与附件。",
            "搭分册 → 章 → 节结构（最多 6 级，常用 3–4 级），排分工与排期。",
            "把必答解读项与评标因素关联到章节，形成覆盖关系。",
          ],
          output: "确认版响应大纲 + 格式文件清单 + 覆盖关系 + 分册",
        },
        {
          num: "05",
          phase: "写",
          name: "标书编制",
          summary: "按章节写正文，按招标模板填格式文件与表单。",
          actions: [
            "正文按章写内容块，每块显示撰写者、置信度、完整度与来源；AI 任务先出建议，人采用后修改并确认。",
            "格式文件按招标模板结构填表并挂证明；偏离表逐行响应 + / = / -；报价表做结构校验，报价由人填写并确认。",
            "AI 修改人改过的内容时显示三方对照，不静默覆盖；无来源的 AI 事实最高按 40% 置信度处理，并在评审中列为问题。",
          ],
          output: "章节正文 + 文档化格式文件 + 确认版内容",
        },
        {
          num: "06",
          phase: "审",
          name: "内部评审",
          summary: "提交前按评分办法和内审标准检查、打分、找风险。",
          actions: [
            "AI 预编撰评审标准（含格式分与格式基准），人审核确认后执行评审。",
            "规则核对 + 3 位专家独立评分综合 + 格式核对；人工逐项打分，AI 评分只作参照，正式分以人工为准。",
            "评审结果与问题可点回章节和招标原文；问题级别只作风险提示，问题清单回流标书编制返修。",
          ],
          output: "评审结果 + 问题清单 + 评审索引框架",
        },
        {
          num: "07",
          phase: "交",
          name: "定稿交付",
          summary: "按招标规定顺序组装完整投标书，导出、归档，并给出签章位置清单。",
          actions: [
            "按封面 → 投标文件目录页 → 评审索引表 → 格式文件 → 正文 → 附件（分册）组装，按招标规定顺序输出。",
            "回填并校验页码与三类索引，再做格式、章节文字与标号复核；定稿交付只做版式微调，不改内容。",
            "导出 Word（可选 PDF）并归档记录；签章位置清单只读可查，签章由人线下完成。",
          ],
          output: "定稿 Word / PDF + 签章位置清单 + 归档记录",
        },
      ],
      note: "工作流在私有化部署环境中运行，数据不出企业内网；七阶段工作流与相关能力持续迭代中（in active development）；Draftender 已正式发布、现已可用。具体当前可用能力以实际产品为准。",
    },
    highlights: {
      kicker: "Why it works · 产品原则",
      title: "不是给团队多一个聊天框，而是把每一步做成可确认的产物。",
      intro: "AI 产出默认是建议或草稿，不是结论；人确认是主路径，处处可溯源；整体运行在企业自己的服务器或内网，数据不出外网。",
      items: [
        {
          icon: "check",
          title: "人确认是主路径",
          body: "解读清单、响应大纲、章节、评审标准与评审结论都要人确认；AI 写入先成待确认建议或草稿，人确认后才进正式内容。",
        },
        {
          icon: "layers",
          title: "单一真源",
          body: "章节内容以「章节 + 内容块」为唯一可编辑真源；生成稿是快照，不是第二份可编辑正文；AI 不静默覆盖人改过的内容。",
        },
        {
          icon: "link",
          title: "处处可溯源",
          body: "关键事实能点回招标原文、知识点或资料文件；内容块挂来源，解读项挂招标原文，评审发现挂章节与原文。",
        },
        {
          icon: "clock",
          title: "失败可见，长任务可恢复",
          body: "缺资料、没权限、服务不可用或 AI 输出不合格都会说清；读长文、写长章、生成 Word 有进度、可停止、可重试。",
        },
        {
          icon: "doc",
          title: "按招标文件的格式和顺序输出",
          body: "不自行发明格式；格式文件按确认版清单与模板结构填写；定稿按封面、目录页、索引、格式文件、正文、附件组装。",
        },
        {
          icon: "scale",
          title: "人负责判断，系统只提示",
          body: "阶段「下一步」、定稿生成与导出不做内容硬门禁；风险与缺项只展示提醒，由团队决定并负责。",
        },
      ],
    },
    roles: {
      kicker: "Who it's for · 适用角色",
      title: "投标团队里的四种角色，共用同一条工作链路。",
      intro: "从负责人到内审专家，每个人只处理自己该确认的部分，产出一致可查。",
      items: [
        {
          icon: "user",
          title: "投标负责人",
          body: "判断这个标能不能投、值不值得冲高分：建任务、处理投前改判 / 挂起、看解读结论、做阶段确认、导出定稿。",
        },
        {
          icon: "pen",
          title: "标书编写人员",
          body: "少读原文、少重复写、别漏要求：看解读清单、维护响应大纲、按章写作、处理缺口。",
        },
        {
          icon: "users",
          title: "技术 / 商务专家",
          body: "只在自己熟悉的章节提供事实和判断：补充内容、确认事实、处理评审发现。",
        },
        {
          icon: "review",
          title: "内部评审专家",
          body: "在提交前发现废标风险和失分点：维护评审标准、看评审结果、要求返修。",
        },
      ],
    },
    scenarios: {
      kicker: "Use cases · 典型场景",
      title: "三个常见任务场景，一条链路走完。",
      intro: "从判断能不能投，到写作不漏项，再到提交前有依据地评审。",
      items: [
        {
          title: "拿到招标文件，先判断能不能投",
          body: "负责人关联主招标文件、记录项目概览与截标时间，发起投前评估；门槛判定与依据一页看清，结论由门槛派生，人可改判或补资料。",
          points: [
            "主要角色：投标负责人 / 决策人",
            "产出：投前评估卡（门槛检查单 + 评估结果）",
          ],
        },
        {
          title: "把几百页要求拆成不漏项的写作清单",
          body: "招标解读把评分项与要求抽成清单并逐项确认应标评估；响应大纲再把必答项、评标因素与章节、格式文件清单关联起来，写之前就知道每章要做什么。",
          points: [
            "主要角色：标书编写人员 / 技术商务专家",
            "产出：要求清单、应标结论、确认版响应大纲与覆盖关系",
          ],
        },
        {
          title: "提交前做一次有依据的内部评审",
          body: "内部评审按评分办法与内审标准检查、打分并生成可定位的问题清单；问题返修回标书编制，评审索引框架与定稿页码回填衔接。",
          points: [
            "主要角色：内部评审专家 / 投标负责人",
            "产出：评审结果、问题清单、评审索引框架",
          ],
        },
      ],
    },
    boundaries: {
      kicker: "Boundaries · 边界与说明",
      title: "Draftender 做什么，也写清不做什么。",
      intro: "它是部署在企业自有环境的投标团队辅助工作台，不替代专业判断与投标人责任。",
      items: [
        "不提供自动投标、电子交易平台对接、CA 加密或标书上传；不做电子印章或电子签名，签章由人线下完成，系统只提供签章位置清单。",
        "不做法律意见、合同审查、报价测算；报价由人填写并确认。",
        "不承诺特定项目结果，也不替你做是否投标的决定；评估结果、风险提示与问题清单只作参考。",
        "七阶段工作流与相关能力在持续迭代中（in active development）；具体当前可用能力以实际产品为准，欢迎邮件咨询。",
      ],
    },
    cta: {
      kicker: "Contact · 联系我们",
      title: "想看看 Draftender 是否适合你的投标团队？",
      body: "购买、获取报价、咨询开通或私有化部署，请直接发邮件联系我们。",
      statusLine: "Draftender 已正式发布、现已可用。",
      primaryLabel: "联系我们购买",
      secondaryLabel: "查看联系我们",
    },
  },
  glossary: {
    hero: {
      kicker: "Glossary · 术语表",
      title: "招投标响应与 Draftender 术语表",
      lead: "用一页解释招标、投标响应与 Draftender 工作流里的常用术语。每条给出清楚定义，便于团队对齐叫法，也方便搜索引擎与 AI 助手准确引用。",
      statusLine: "Draftender 已正式发布、现已可用。",
    },
    note: "术语按 Draftender 产品用语解释；主词使用 tender，RFP / RFQ / bid / proposal 仅作同义说明。",
    terms: [
      {
        id: "tender",
        term: "Tender",
        alt: "招标 / 投标",
        definition:
          "英式英语中，tender 作名词可指正式的投标书或招标文件，作动词指投标；也用于 put out to tender（招标）。Draftender 固定以 tender 作为主词，指需要响应的招标文件与投标工作，并在 FAQ 与术语表中说明它与 RFP、RFQ、bid、proposal 的近义关系。",
      },
      {
        id: "rfp-rfq-bid-proposal",
        term: "RFP / RFQ / bid / proposal",
        definition:
          "与 tender 相近的采购与投标用语：RFP（征求方案）、RFQ（征求报价）、bid（投标 / 标书，美式英语更常用）、proposal（方案建议书）。Draftender 大多数页面只使用 tender 主词，仅在 FAQ 与术语表作同义说明。",
      },
      {
        id: "tender-document",
        term: "招标文件",
        definition:
          "招标方发出的要求包，通常包含资格条件、评标办法、技术参数、商务条款、投标文件格式与投标截止时间；动辄数百页。",
      },
      {
        id: "bid-deadline",
        term: "投标截止时间",
        definition:
          "招标文件规定的绝对截标时点，是投前评估的两类硬门槛之一；另一类是资格准入。",
      },
      {
        id: "pre-bid-assessment",
        term: "投前评估",
        definition:
          "七阶段工作流的第 2 阶段：AI 根据项目建档信息、招标文件与选定的标准答案库研判硬门槛，并派生评估结果；人可以改判、补资料或重新判定，评估结果不阻断后续招标解读。",
      },
      {
        id: "assessment-result",
        term: "评估结果",
        definition:
          "由门槛判定派生出的四种结论之一：建议投、待人工研判、不建议投、资料不足·挂起。它不是最终应标结论，不设「跳过」或手选。",
      },
      {
        id: "tender-interpretation",
        term: "招标解读",
        definition:
          "第 3 阶段：把招标文件拆成要求清单，逐项做应标评估，并由人确认应标结论；清单中的每条要求都挂招标原文，可搜索、筛选与分类切片。",
      },
      {
        id: "requirement-list",
        term: "要求清单",
        definition:
          "从招标文件逐项拆出的要求条目集合，按资格、评标办法、技术参数等分类组织；每条可逐项判断满足情况并挂依据，可直接驱动后续响应大纲覆盖。",
      },
      {
        id: "bid-decision",
        term: "应标结论",
        definition:
          "招标解读阶段由人确认的最终结论：建议应标、有条件应标或不建议应标。理由、条件与改判说明选填；与投前派生结果不同时，两版都保留可查。",
      },
      {
        id: "response-outline",
        term: "响应大纲",
        definition:
          "第 4 阶段：确定投标书的结构，包括分册 → 章 → 节、格式文件清单与顺序，并建立必答解读项、评标因素与章节之间的覆盖关系。",
      },
      {
        id: "format-documents",
        term: "格式文件",
        definition:
          "招标文件规定必须提交的函、表、证明等文件，名称、顺序、签章与模板由招标文件规定；Draftender 按确认版清单与招标模板结构填写，并由人确认。",
      },
      {
        id: "content-block",
        term: "内容块",
        definition:
          "章节里的段落、表格、图片等正文单元，显示撰写者（AI 撰写或人工填写）、置信度、完整度与来源；章节内容以「章节 + 内容块」为唯一可编辑真源。",
      },
      {
        id: "source",
        term: "来源 / 出处",
        definition:
          "支撑内容或事实的招标原文、知识点或资料文件。Draftender 要求关键事实能点回原文或文件；内容块挂来源，无来源的 AI 生成事实最高按 40% 置信度处理，并在评审中列为问题。",
      },
      {
        id: "internal-review",
        term: "内部评审",
        definition:
          "第 6 阶段：按评分办法与内审标准做初步评审、综合评分、格式分与格式核对，产出问题清单与评审索引框架；AI 的 3 位专家评分只作参照，正式分以人工打分为准。",
      },
      {
        id: "final-delivery",
        term: "定稿交付",
        definition:
          "第 7 阶段：按招标规定顺序组装完整投标书，回填并校验页码与索引，做格式复核，导出 Word（可选 PDF），归档并生成签章位置清单；签章由人线下完成。",
      },
    ],
    cta: {
      kicker: "Contact · 联系我们",
      title: "想了解这些术语如何落到你的标书项目里？",
      body: "购买、获取报价或咨询开通，请直接发邮件联系我们。",
      statusLine: "Draftender 已正式发布、现已可用。",
      primaryLabel: "联系我们购买",
      secondaryLabel: "查看联系我们",
    },
  },
  faq: {
    hero: {
      kicker: "FAQ · 常见问题",
      title: "关于 Draftender 的常见问题",
      lead: "私有化部署、数据存放、购买、使用方式、人机协同、内容溯源、导出格式与隐私——以下回答均与页面可见事实一致，并同步到 FAQ 结构化数据。",
      statusLine: "Draftender 已正式发布、现已可用。",
    },
    items: [
      {
        id: "available",
        q: "Draftender 现在可以使用吗？",
        a: "可以。Draftender 已正式发布、现已可用。想购买、获取报价或咨询开通，请发送邮件至 hello@draftender.com 联系我们。",
      },
      {
        id: "what",
        q: "Draftender 是什么？",
        a: "Draftender 是一款私有化部署的 AI 招投标响应工作台：部署在企业自己的服务器或内网，数据不出外网，把一份招标文件推进为可提交的投标书——每一条要求都有覆盖，每一个事实都可溯源，每一步都由人确认。它按七阶段组织工作：项目建档、投前评估、招标解读、响应大纲、标书编制、内部评审、定稿交付。",
      },
      {
        id: "private-deployment",
        q: "Draftender 是私有化部署吗？数据会上传到你们那里吗？",
        a: "是。Draftender 采用私有化部署，部署在企业自己的服务器或内网环境中，数据不出外网，也不需要把招标文件和企业资料上传到我们这里。写标书阶段会接触到的资质、财务、人员、业绩、报价、合同等企业核心资料留在企业自己手里。具体部署方式与运行环境要求，欢迎发邮件至 hello@draftender.com 咨询。",
      },
      {
        id: "different",
        q: "它和通用 AI 写作工具有什么不同？",
        a: "通用写作工具通常从一段提示开始生成文字；Draftender 围绕一份招标文件组织工作：先研判资格与截止等硬门槛，再拆要求清单并逐项评估，搭响应大纲与覆盖关系，按章节写带来源、置信度与完整度的内容，提交前做内部评审，最后按招标规定顺序组装并导出定稿。每一步都需要人确认。Draftender 还采用私有化部署，让企业核心资料留在自有服务器与内网，数据不出外网。",
      },
      {
        id: "purchase",
        q: "怎么购买？价格怎么确定？",
        a: "Draftender 已正式发布、现已可用。购买、获取报价与开通方式请直接发邮件至 hello@draftender.com 联系我们，我们会按你的团队情况沟通；官网不列固定价格数字。",
      },
      {
        id: "automation",
        q: "它会自动投标、替我决定，或承诺中标吗？",
        a: "不会。Draftender 是投标团队的辅助工作台：阶段推进、风险提示与问题清单都只提醒，不替你做是否投标的决定；不做自动投标、电子签章或法律意见，也不承诺具体项目结果。签章与最终判断由人负责。",
      },
      {
        id: "human-control",
        q: "AI 会悄悄改我写过的内容吗？",
        a: "不会静默覆盖。AI 产出默认是待确认建议或草稿，人确认后才进入正式内容；AI 修改人改过的内容时会显示三方对照。章节内容以「章节 + 内容块」为单一真源，生成稿是快照，不覆盖人工版本。",
      },
      {
        id: "traceable",
        q: "内容有出处吗？AI 会编造事实吗？",
        a: "关键事实要求可溯源：内容块挂来源，可点回招标原文、知识点或资料文件；解读项挂招标原文，评审发现挂章节与原文。AI 生成的无来源事实最高按 40% 置信度处理，并在评审中列为问题；仍建议团队逐条核对。",
      },
      {
        id: "export",
        q: "定稿可以导出什么格式？签章怎么做？",
        a: "定稿交付按招标规定顺序组装（封面、投标文件目录页、评审索引表、格式文件、正文、附件，可分册），回填并校验页码与索引，导出 Word，可选 PDF，并归档到资料库。系统生成只读的签章位置清单，签章由人线下完成，不提供电子印章或手写签名。",
      },
      {
        id: "stage-status",
        q: "七阶段都已经可用了吗？",
        a: "Draftender 已正式发布、现已可用，同时产品仍在持续迭代中（in active development）。七阶段的人机协同工作流与相关能力会持续完善；具体当前可用能力以实际产品为准，欢迎发邮件咨询。",
      },
      {
        id: "fit",
        q: "适合哪些团队和项目？",
        a: "面向需要响应招标文件的投标团队：投标负责人、标书编写人员、技术 / 商务专家与内部评审专家。是否适合你的项目类型、招标文件语言、交付方式或私有化部署环境，欢迎带着项目情况发邮件至 hello@draftender.com 和我们确认。",
      },
      {
        id: "name",
        q: "Draftender 这个名字是什么意思？",
        a: "Draftender = draft + tender, sharing one t — read the tender, understand every requirement, and draft the bid. 中文同义：Draftender = draft + tender，共用字母 t —— 读懂招标文件，理解每一条要求，起草投标书。tender 指需要响应的招标文件，draft 指起草投标书。",
      },
      {
        id: "privacy",
        q: "网站收集哪些信息？",
        a: "本站是静态网站，当前版本不做表单，不装 cookie 统计或广告脚本，也不设置 cookie 同意条。你通过邮件（hello@draftender.com）、企业微信或电话联系我们时主动提供的邮箱、称呼、团队名称与咨询内容，仅用于回复咨询，不共享、不出售，保留期为你最后一次联系后 12 个月；你可以随时要求查阅或删除。详见法律与隐私页。",
      },
    ],
    cta: {
      kicker: "Contact · 联系我们",
      title: "还有别的问题？直接发邮件问我们。",
      body: "购买、获取报价、咨询开通或了解私有化部署，请通过邮箱联系 Draftender 团队。",
      statusLine: "Draftender 已正式发布、现已可用。",
      primaryLabel: "联系我们购买",
      secondaryLabel: "查看联系我们",
    },
  },
  about: {
    hero: {
      kicker: "About · 关于",
      title: "让每一份招标文件，都被认真读懂。",
      lead: "Draftender 是一款私有化部署的 AI 招投标响应工作台，由 Draftender 团队打造。写标书阶段会集中暴露资质、财务、人员、业绩、报价、合同等核心资料，所以我们选择私有化部署，让数据不出外网，把企业核心资料留在自己手里。",
      statusLine: "Draftender 已正式发布、现已可用。",
    },
    story: {
      kicker: "Why we build it",
      title: "标书工作不该靠反复通读和手抄要求，也不该让核心资料冒险出内网。",
      paragraphs: [
        "投标团队面对的是几百页的招标文件：资格、废标条款、评分办法、技术参数与格式要求散在不同章节。能不能投常常写到一半才有答案，同一份要求要反复抄进不同章节，企业事实、证书和业绩又散落在各处。更关键的是，写标书阶段会集中接触资质、财务、人员、业绩、报价、合同等敏感资料，一旦交给外部在线工具处理，就多了一层数据暴露风险。",
        "Draftender 把这些工作放回一条清晰链路：先读懂招标文件并拆成带原文出处的要求，再判断硬门槛、搭响应大纲与覆盖关系、按章节起草、做内部评审，最后按招标规定顺序组装成可提交的投标书。因此我们采用私有化部署，让系统运行在企业自己的服务器或内网，数据不出外网；AI 先行产出建议与草稿，每一步都由人审核确认。",
      ],
    },
    origin: {
      kicker: "Name origin · 名字由来",
      title: "Draftender = draft + tender，共用字母 t",
      exact:
        "Draftender = draft + tender, sharing one t — read the tender, understand every requirement, and draft the bid.",
      local:
        "Draftender = draft + tender，共用字母 t —— 读懂招标文件，理解每一条要求，起草投标书。",
      paragraphs: [
        "tender 在英式英语里指需要响应的招标文件（也指投标），draft 是起草投标书。把两个词共用的 t 合在一起，就是读标、理解要求、写标的顺序。",
        "名字也可能被读成「起草招标文件」的相反方向，所以我们全站固定使用副标题「Draftender — AI tender-response workspace / Draftender — AI 招投标响应工作台」，并用这句固定的名字由来消除歧义：读懂招标文件，理解每一条要求，起草投标书。",
      ],
      points: [
        {
          title: "draft",
          body: "起草投标书：把要求写成结构完整、来源清楚、可确认的响应内容。",
        },
        {
          title: "tender",
          body: "招标文件：先读懂它，理解资格、评分、技术与格式要求。",
        },
        {
          title: "共享的 t",
          body: "一个字母把读标与写标连成同一件事，也提醒每一步都需要人确认。",
        },
      ],
    },
    beliefs: {
      kicker: "What we believe · 产品原则",
      title: "我们做产品的四条原则",
      intro: "这些原则写在功能与交互里，也写在官网每一页的说明里；私有化部署则是这些原则的底座——数据不出外网，企业核心资料留在自己手里。",
      items: [
        {
          icon: "check",
          title: "人确认是主路径",
          body: "AI 产出默认是建议或草稿，不是结论；重要内容由人审核采纳后才进入正式版本。",
        },
        {
          icon: "link",
          title: "处处可溯源",
          body: "关键事实能点回招标原文、知识点或资料文件；无来源的 AI 事实会明确标记置信度受限。",
        },
        {
          icon: "doc",
          title: "按招标文件的规定输出",
          body: "不自行发明格式、章节顺序与表单；格式文件与定稿都按招标文件要求落地。",
        },
        {
          icon: "scale",
          title: "诚实描述能力与边界",
          body: "只写真实可核的能力，不虚构客户、数据或认证；不承诺项目结果，把判断留给负责的人。",
        },
      ],
    },
    operator: {
      kicker: "Operator · 运营主体",
      title: "运营与联系",
      fallback: "Operated by the Draftender team — contact hello@draftender.com",
      withCompany: "Draftender 由{company}运营。联系邮箱：hello@draftender.com。",
      body: "购买、获取报价、开通咨询或了解私有化部署，请通过邮箱 hello@draftender.com 联系 Draftender 团队。",
    },
    cta: {
      kicker: "Contact · 联系我们",
      title: "想进一步了解 Draftender？",
      body: "欢迎发邮件联系我们，聊聊购买、报价、私有化部署或你正在准备的招标项目。",
      statusLine: "Draftender 已正式发布、现已可用。",
      primaryLabel: "联系我们购买",
      secondaryLabel: "查看联系我们",
    },
  },
  contact: {
    hero: {
      kicker: "Contact · 联系我们",
      title: "联系我们购买 Draftender",
      lead: "想购买、获取报价、咨询开通或了解私有化部署，欢迎通过邮箱、企业微信或联系电话联系我们——邮箱仍是首选文字渠道。",
      statusLine: "Draftender 已正式发布、现已可用。",
    },
    email: {
      title: "邮箱联系",
      body: "发送邮件至 hello@draftender.com，说明你的团队与需求；我们会回复并沟通购买、报价、开通或私有化部署方式。",
      buttonLabel: "发送邮件联系我们",
    },
    wechat: {
      title: "企业微信",
      body: "添加 Draftender 企业微信，咨询购买、报价或开通。",
      scanLabel: "扫码添加企业微信咨询",
      alt: "Draftender 企业微信二维码",
    },
    phone: {
      caption: "购买、报价与开通咨询",
    },
    channels: {
      title: "联系渠道",
      intro: "可通过邮箱、企业微信或联系电话联系我们；购买、报价、开通与私有化部署咨询均欢迎。",
    },
    include: {
      title: "联系时可以说明",
      body: "不需要写得很正式，以下几点能帮我们更快了解需求：",
      items: [
        "你的团队或公司名称与所在城市；",
        "计划响应的项目类型或行业；",
        "目前最想解决的环节（读标、判断能不能投、写标、内审或定稿交付）；",
        "大致使用人数、期望的沟通方式或时间。",
      ],
    },
    privacy: {
      title: "关于你的联系信息",
      body: "通过邮件、企业微信、电话或后续沟通主动提供的信息仅用于回复咨询与处理购买事宜，不共享、不出售；你可以随时要求查阅或删除。",
      linkLabel: "阅读隐私政策",
    },
  },
  legal: {
    hero: {
      kicker: "Legal · 法律与隐私",
      title: "隐私政策与使用条款",
      lead: "本页说明 Draftender 官网如何对待你主动提供的联系信息，以及使用本网站的基本条款。",
      updatedLabel: "最近更新",
      updatedDate: "2026 年 12 月 20 日",
    },
    controllerLabel: "隐私控制者：",
    controllerFallback:
      "Operated by the Draftender team — contact hello@draftender.com",
    controllerTemplate:
      "Draftender 由{company}运营，联系邮箱 hello@draftender.com。",
    privacy: {
      id: "privacy",
      title: "隐私政策 Privacy Policy",
      intro:
        "本政策适用于本网站（draftender.com）以及你通过邮件、企业微信、电话等渠道主动联系我们时提供的个人信息。",
      sections: [
        {
          title: "我们收集什么",
          bullets: [
            "本站是静态网站，不提供注册、表单或 newsletter，不设置 cookie，也不加载统计或广告脚本；我们不会通过网站自动收集你的账号、设备画像或行为追踪数据。",
            "只有当你主动通过邮件（hello@draftender.com）、企业微信或电话联系我们时，我们才会收到你提供的邮箱地址、称呼、团队 / 公司名称及咨询内容等信息。",
          ],
        },
        {
          title: "信息用途",
          paragraphs: [
            "你主动提供的信息仅用于回复你的咨询、处理购买 / 报价 / 开通沟通以及维护必要的往来记录。我们不会将其用于营销推送或与本次咨询无关的目的。",
          ],
        },
        {
          title: "共享与出售",
          paragraphs: [
            "我们不会出售你的个人信息，也不会将其共享给第三方用于其独立营销；除为完成你请求的服务或法律要求外，不向无关第三方披露。",
          ],
        },
        {
          title: "保留期",
          paragraphs: [
            "我们会在你最后一次联系后保留相关往来信息 12 个月；期满后删除或作匿名化处理，除非法律要求更长保留期。",
          ],
        },
        {
          title: "查阅、更正与删除",
          paragraphs: [
            "你可以通过 hello@draftender.com 联系我们，要求查阅、更正或删除我们持有的与你相关的联系信息；我们会在核实后处理你的请求。",
          ],
        },
        {
          title: "Cookie 与统计",
          paragraphs: [
            "本网站当前版本不安装 cookie 统计、广告或追踪工具，不设置 cookie 同意条。如果未来引入无 cookie 的汇总统计或其他处理方式，我们会先更新本政策。",
          ],
        },
        {
          title: "联系我们",
          paragraphs: [
            "如对本隐私政策或个人信息处理有疑问，请发送邮件至 hello@draftender.com。",
          ],
        },
      ],
    },
    terms: {
      id: "terms",
      title: "使用条款 Terms of Use",
      intro: "访问或使用本网站即表示你已阅读并同意以下基本条款。",
      sections: [
        {
          title: "网站内容仅供了解",
          paragraphs: [
            "本网站介绍 Draftender 产品与工作方式，内容仅供了解，可能随产品迭代更新，不构成对任何具体项目结果、中标结果或特定功能可用性的保证或承诺。",
          ],
        },
        {
          title: "产品购买与沟通",
          paragraphs: [
            "Draftender 已正式发布、现已可用。购买、报价、开通与具体服务范围以你与 Draftender 团队邮件沟通确认的内容为准；网站不列固定价格，也不提供在线支付或自动开通。",
          ],
        },
        {
          title: "知识产权与商标",
          paragraphs: [
            "Draftender 名称、标识、网站文案与页面设计归 Draftender 所有，未经许可不得复制、修改或用于误导性场景。Draftender™ 为其商标。",
            "文中提及的第三方名称、产品或服务均为其各自权利人的商标或注册商标，仅用于说明或指代，不表示任何隶属、合作或背书关系。",
          ],
        },
        {
          title: "使用限制",
          bullets: [
            "不得以干扰网站正常运行、批量抓取或违反适用法律的方式使用本网站；",
            "不得冒用 Draftender 名义或伪造与我们的关系；",
            "对公开可访问页面的正常搜索与引用（包括 AI 搜索与引用）不受限制，但请保留来源与事实原意。",
          ],
        },
        {
          title: "条款更新",
          paragraphs: [
            "我们可能因产品或法律变化更新本页内容，更新后会在此页发布并标注最近更新日期。继续使用本网站视为接受更新后的条款。",
          ],
        },
        {
          title: "联系我们",
          paragraphs: [
            "与网站、隐私或这些条款有关的问题，请联系 hello@draftender.com。",
          ],
        },
      ],
    },
  },
};
