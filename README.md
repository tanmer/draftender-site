# Draftender Website

中文 | [English](README.en.md)

**Draftender — 私有化部署的 AI 招投标响应工作台**：AI 研判招标需求，智能起草投标书。部署在企业自己的服务器或内网，数据不出外网，把一份招标文件推进为可提交的投标书——每一条要求都有覆盖，每一个事实都可溯源，每一步都由人确认。

官方网站：**[https://draftender.com/](https://draftender.com/)**（中文主线，默认） · **[https://draftender.com/en/](https://draftender.com/en/)**（英文）

[中文官网](https://draftender.com/) · [英文官网](https://draftender.com/en/) · [产品介绍](https://draftender.com/product/) · [常见问题](https://draftender.com/faq/) · [术语表](https://draftender.com/glossary/) · [联系我们](https://draftender.com/contact/) · [llms.txt](https://draftender.com/llms.txt)

<img src="docs/screenshots/desktop-zh-home.png" alt="Draftender 中文官网首页" width="720">

## Draftender 是什么？

Draftender 是一款 **私有化部署的 AI 招投标响应工作台**，面向需要响应招标文件的投标团队，把招标（tender）、RFP、标书（bid）与投标方案（proposal）响应工作组织在同一条工作链路中。它围绕一份招标文件，按七个阶段推进：先判断能不能投，再逐条解读招标要求、规划响应大纲、按章起草带来源的投标书内容、提交前进行内部评审，最后按招标文件规定的顺序组装并导出定稿。

写标书阶段会集中接触资质、财务、人员、业绩、报价、合同等敏感资料。Draftender 直接部署在企业自己的服务器或内网环境中，数据不出外网，企业核心资料留在自己手里，不需要上传到外部在线工具。

与通用 AI 写作工具从一段提示开始生成文字不同，Draftender 把招标原文、要求清单、响应大纲、章节内容块、来源、评审发现与定稿导出连在一起。AI 产出默认是待确认的建议或草稿，每一步都由人审核确认后才进入正式内容。

Draftender 已正式发布、现已可用。购买、获取报价或咨询开通，请发送邮件至 [hello@draftender.com](mailto:hello@draftender.com)。

## 适合哪些团队？

Draftender 面向需要响应招标文件（含招标、RFP、标书与投标方案响应）的投标团队，四种角色在企业自有环境中共用同一条工作链路：

- **投标负责人**：判断能不能投、值不值得冲高分；创建任务，处理投前改判或挂起，查看解读结论，做阶段确认并导出定稿。
- **标书编写人员**：少读原文、少重复写、不漏要求；依据要求清单与响应大纲按章写作并处理缺口。
- **技术 / 商务专家**：只在自己熟悉的章节提供事实和判断，补充内容、确认事实并处理评审发现。
- **内部评审专家**：在提交前发现废标风险和失分点，维护评审标准、查看评审结果并要求返修。

典型场景包括：拿到招标文件先判断能不能投；把几百页招标要求拆成不漏项的写作清单；提交前做一次有依据的内部评审。

## Draftender 如何工作（七阶段人机协同）

工作流按五个动作展开——**读 → 评 → 写 → 审 → 交**——并细化为七个阶段，整体在企业自己的服务器或内网中运行，数据不出外网。每个阶段都有输入、关键动作与最小可确认产出；阶段推进只做提示，不做内容硬门禁。

| # | 阶段 | 做什么 | 最小可确认产出 |
|---|---|---|---|
| 01 | **项目建档** | 记录投标项目、招标主文件、澄清、补遗与模板文件，以及截标时间。 | 项目总览 + 招标文件 |
| 02 | **投前评估** | 先查资格与绝对截标时间等硬门槛；人可改判、补充证据或重新运行评估。 | 门槛检查单 + 评估结果 |
| 03 | **招标解读** | 拆出逐条挂接招标原文的要求清单，并逐项判断能否满足。 | 要求清单 + 应标结论 |
| 04 | **响应大纲** | 明确分册、章、节结构、格式文件清单、负责人、进度与覆盖关系。 | 确认版大纲 + 格式文件清单 |
| 05 | **标书编制** | 按章编写带作者、置信度、完整度与来源的内容块；按招标模板填写格式文件与表单。 | 章节内容块 + 格式文件与表单 |
| 06 | **内部评审** | 按评分方法与内部评审标准检查、打分，并生成可定位到章节与原文的问题清单。 | 评审结果 + 问题清单 |
| 07 | **定稿交付** | 按招标规定顺序组装完整投标书，校验页码与索引，导出并归档，同时生成签章位置清单。 | Word / PDF + 签章位置清单 + 归档 |

**当前状态：** Draftender 已正式发布、现已可用。七阶段工作流与相关能力仍在持续迭代中（in active development）；具体当前可用能力，欢迎发邮件咨询。

## 官网可以看什么

官网是一个中英双语静态站点，中文与英文各 8 个页面：首页、产品介绍、术语表、常见问题、关于、联系我们、法律与隐私，以及品牌视觉规范；中文默认位于 `/`，英文镜像位于 `/en/`。

- [产品介绍](https://draftender.com/product/)：七阶段人机协同、适用角色与产品边界
- [术语表](https://draftender.com/glossary/)：招标、要求清单、响应大纲、内容块、来源等 15 条术语
- [常见问题](https://draftender.com/faq/)：私有化部署、数据存放、购买、使用、溯源、导出与隐私
- [关于](https://draftender.com/about/)：名字由来、产品原则与运营主体
- [联系我们](https://draftender.com/contact/)：邮箱、企业微信与联系电话
- [法律与隐私](https://draftender.com/legal/)：隐私政策与使用条款
- [品牌视觉规范](https://draftender.com/style-tile/)：色板、字体层级、按钮与控件、Lucide 图标规范，以及登记表与文件流样例

官网还提供机器可读入口：[llms.txt](https://draftender.com/llms.txt) · [英文版 llms.txt](https://draftender.com/en/llms.txt) · [index.md](https://draftender.com/index.md) · [robots.txt](https://draftender.com/robots.txt) · [sitemap.xml](https://draftender.com/sitemap.xml)

## 名字由来

**Draftender = draft + tender, sharing one t — read the tender, understand every requirement, and draft the bid.**

在英式英语中，*tender* 指需要响应的招标文件（也指投标），*to draft* 指起草投标书。把两个词共用的字母 **t** 合在一起，正对应实际工作的顺序：读懂招标文件，理解每一条要求，起草投标书。为消除「起草招标文件」的歧义，全站固定使用副标题 **AI 招投标响应工作台**（英文：**AI tender-response workspace**）。

## 常见问题

### Draftender 现在可以使用吗？

可以。Draftender 已正式发布、现已可用。想购买、获取报价或咨询开通，请发送邮件至 [hello@draftender.com](mailto:hello@draftender.com) 联系我们。

### Draftender 是私有化部署吗？数据会上传到你们那里吗？

是。Draftender 采用私有化部署，部署在企业自己的服务器或内网环境中，数据不出外网，也不需要把招标文件和企业资料上传到我们这里。写标书阶段会接触到的资质、财务、人员、业绩、报价、合同等企业核心资料留在企业自己手里。具体部署方式与运行环境要求，欢迎发邮件至 [hello@draftender.com](mailto:hello@draftender.com) 咨询。

### Draftender 是什么？

Draftender 是一款私有化部署的 AI 招投标响应工作台：把一份招标文件推进为可提交的投标书——每一条要求都有覆盖，每一个事实都可溯源，每一步都由人确认。它按七阶段组织工作：项目建档、投前评估、招标解读、响应大纲、标书编制、内部评审、定稿交付。

### 它和通用 AI 写作工具有什么不同？

通用写作工具通常从一段提示开始生成文字；Draftender 围绕一份招标文件组织工作：先研判资格与截止时间等硬门槛，再拆要求清单并逐项评估，搭建响应大纲与覆盖关系，按章节写带来源、置信度与完整度的内容，提交前做内部评审，最后按招标规定顺序组装并导出定稿。每一步都需要人确认。Draftender 还采用私有化部署，让企业核心资料留在自有服务器与内网，数据不出外网。

### 内容有出处吗？AI 会编造事实吗？

关键事实要求可溯源：内容块挂来源，可点回招标原文、知识点或资料文件；解读项挂招标原文，评审发现挂章节与原文。AI 生成的无来源事实最高按 40% 置信度处理，并在评审中列为问题；仍建议团队逐条核对。

## 官方联系

- 官方网站（中文主线，默认）：[https://draftender.com/](https://draftender.com/)
- 英文官网：[https://draftender.com/en/](https://draftender.com/en/)
- 购买、报价、开通与私有化部署咨询：[hello@draftender.com](mailto:hello@draftender.com) · [联系我们](https://draftender.com/contact/)
- 运营主体：成都探码科技有限公司

## 许可与品牌声明

本仓库源代码采用 [MIT License](LICENSE) 授权。

该许可仅适用于源代码。官网文案、品牌名称、标识、截图与企业微信二维码均为 © 2026 成都探码科技有限公司 所有，保留所有权利。Screenshots, site copy, brand name, logos and contact QR are © 2026 成都探码科技有限公司. All rights reserved. Draftender™ 是 Draftender 的商标；文中提及的第三方名称、产品或服务均为其各自权利人的商标或注册商标。
