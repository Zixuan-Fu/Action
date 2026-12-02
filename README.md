# 行则将至 · 行读

一个静态的个人论文阅读库，灵感来自 Nature Will 的留白、自由排版和动态艺术，采用暖白纸张底色，同时保留“raw → wiki → index”的知识库思路。

## 在线访问与部署

网站：<https://zixuan-fu.github.io/Action/>

论文库：<https://zixuan-fu.github.io/Action/reading-paper.html>

GitHub 仓库：<https://github.com/Zixuan-Fu/Action>

仓库使用 GitHub Actions 部署 GitHub Pages；推送到 `main` 后会自动更新，部署进度可在仓库的 Actions 页面查看。Pages 的部署来源设为 GitHub Actions。

论文页的新增条目、分类、阅读状态和总结会保存在当前浏览器的 `localStorage` 中，不会同步到 GitHub 或其他设备。线上网址与 localhost 的记录各自独立。

## 阅读库

- 内容分为“前沿模型、RL、infra、RSI、Summary、continual learning”，默认可查看全部文章；待读列表汇总所有类别中尚未阅读的内容。
- 在类别内搜索标题、作者、来源、tag 和总结；可以同时选择多个 tag，筛出同时包含这些 tag 的文章。
- 添加或编辑文章时，可以修改类别、阅读状态、来源、多个 tag 和阅读总结。
- 在列表、文章编辑框或详情页点击“删除”，确认后移入“最近删除”；可立即撤销，也可以在列表侧栏打开“最近删除”恢复。删除后不参与搜索、分类和标签统计，刷新也不会重新导入；恢复时保留原 ID、分类、阅读状态、总结和图片。删除与恢复只影响当前浏览器的数据。
- 点击标题进入 `paper.html?id=文章ID` 查看自己的总结；用 Markdown 编写，可以切换预览。支持标题、加粗、斜体、删除线、嵌套列表、任务列表、引用、表格、链接、图片、LaTeX 公式和代码块。返回列表会保留原来的类别与筛选。
- arXiv 来源显示编号并链接到摘要页；其他来源显示站点名，也可以手动指定来源名称。
- 原来的记录沿用 `xing-paper-library` 存储键，自动补上类别，保留已有摘记和其他字段。初始示例在 `assets/reading-store.js` 中，未代写个人总结。

数据逻辑检查：`npm test`，无需安装依赖。

### Summary 专题

Summary 分类收录 65 篇 Agent Summary、Context Compaction / Folding、Agent Memory、Trajectory / Prompt Compression、摘要基础和评测文献，附通用标签与独立的 P0/P1/P2 阅读优先级。原 44 篇的来源见 [核验清单](docs/summary-papers.md)，数据位于 `assets/summary-papers.js`；飞书文档补充 21 篇，跳过 15 篇已有论文，详见 [补充与去重清单](docs/feishu-papers.md)，新增数据位于 `assets/feishu-papers.js`。新增条目默认待读，个人笔记与总结留空。

首次打开论文列表或详情页会自动进行一次性导入。已有论文按标题或规范化来源链接去重，保留原分类、状态、笔记和自定义字段；浏览器中的原始数据会先备份到 `xing-paper-library:summary-20261201:backup`。完成后记录迁移标记，刷新不会重复导入；无效原数据不会被替换。

飞书补充使用独立迁移标记 `xing-paper-library:feishu-20261201` 和备份 `xing-paper-library:feishu-20261201:backup`，已导入原合集的浏览器也会收到新增论文。按标题、别名或 arXiv 编号去重，不覆盖旧笔记，也不恢复此前删除的条目。

Summary 合集使用 10 种通用标签：`summary`、`sft`、`rl`、`training-free`、`memory`、`coding`、`benchmark`、`survey`、`theory`、`dataset`。优先级显示在作者日期旁；原细分标签和论文简称保留为可搜索关键词。2026-12-02 的两次标签迁移也会更新已经导入的浏览器数据，原始记录独立备份，个人标签保留。方法依据和迁移说明见 [论文标签](docs/paper-tags.md)。

Markdown 使用随网站发布的 Marked 解析器，公式使用本地 KaTeX 和字体；预览和保存后的展示使用同一套渲染，不依赖外部 CDN。原始 HTML 会作为文字显示。

### November 2026：Memory、Skills 与 Self-Improving Agents

2026-12-02 补入用户提供的 11 月阅读清单：17 篇论文和 1 篇 Anthropic 官方指南，按主题归入现有六个栏目，相关论文可跨栏查看。“Letting Models Manage Their Own Context: Where We Stand”（arXiv:2611.34147）已包含在清单中，仅建一条记录，归入 Summary 并关联 infra。数据在 `assets/november-agent-papers.js`，逐项来源、分类及方法标签依据见 [入库清单](docs/november-agent-papers.md)。短简介根据官方摘要／原文整理，个人笔记留空，默认待读。

列表和详情页自动执行一次性导入，标记为 `xing-paper-library:november-agents-20261202`，原始记录备份到同名 `:backup`。按来源、题名和别名去重，复用已有记录并补充栏目关联及少量通用标签，保留个人分类、ID、状态、笔记、附件引用、简介和删除状态。标准初始库新增 18 条，合计 101 条；刷新不重复导入。

### continual learning 专题

Personal Agent 主题核验：15 篇论文中 3 篇明确涉及，标记 `personal-agent`；另有 2 篇通用记忆／技能研究标记 `personal-agent-related`。1 篇调研导读不计入论文数。依据、统计口径与浏览器标签升级说明见 [Personal Agent 标签](docs/personal-agent-tags.md)。

2026-12-02 的持续学习调研收录 1 篇调研导读与 15 篇论文，覆盖经典 CL、预训练模型、LLM／VLM、测试时适应、Agent 记忆与技能、机器人及评测。导读与来源核验清单见 [持续学习调研](docs/continual-learning.md)，数据位于 `assets/continual-papers.js`。条目附少量通用标签、可搜索关键词和 P0/P1/P2 阅读优先级，默认待读。调研导读明确标注 AI 辅助整理；单篇论文的个人阅读笔记留空。

列表与详情页会自动一次性导入。现有 LongMemEval 复用于两个专题，通过附加 `collections` 关联出现于 continual learning，保留原 Summary 分类与笔记，不创建重复论文。所有专题的计数、筛选和搜索都识别这类关联，“全部文章”仍按唯一条目计数。标准初始库新增 15 条，专题可见共 16 条；已删除论文不重新显示。

本次导入使用 `xing-paper-library:continual-20261202` 标记；原始浏览器记录先备份到 `xing-paper-library:continual-20261202:backup`。按标题、别名或规范化 arXiv 链接去重，保留已有状态、笔记、分类、ID 和自定义字段。标记最后写入，失败可安全重试；刷新不重复导入，也不覆盖后续编辑。发布后的各浏览器首次访问时分别导入，个人编辑仍只保存在当前浏览器。

公式可用 `$C_t$`、`$$C_t = (Q, T, S_{t-2}, I_{t-1})$$`，也支持 `\(…\)`、`\[…\]`；代码块和行内代码里的公式符号仍按原文显示。

图片可使用 `![说明](https://example.com/figure.png)`，也可在编辑器中点击“插入图片”、直接粘贴截图或拖入图片。支持 PNG、JPEG、WebP、GIF，单张上限 15 MB。本地图片存到当前浏览器的 IndexedDB，笔记只保存附件引用，避免把图片塞进文字存储；保存后刷新可继续查看。图片和总结均不会自动同步到其他浏览器或设备。无法访问的图片显示可读提示，可重新插入或更换公开图片链接。

## “行”字标识

导航、首页标题和页脚的“行”直接使用原字体 `LuoGuoChengMaoBiXiaoXingJianTi-2.ttf` 的 SVG 轮廓，内联在各页面中，首次显示无需下载字体或执行 JavaScript。大小沿用原有的响应式字号，颜色继承文字颜色；保留隐藏的“行”字供辅助阅读工具读取。首页下方的整句书法仍使用原字体。

四个页面的标签页图标统一使用同款草书“行”：`assets/favicon.svg` 提供矢量图标，`assets/favicon.ico` 提供 16/32/48/64 像素兼容图标，`assets/apple-touch-icon.png` 用于添加到主屏幕。图标带浅色底，在深浅标签栏上均可辨认，无需加载字体。

## 本地运行

无需安装依赖，在本目录执行：

```bash
python3 -m http.server 4173
```

然后打开 <http://localhost:4173>。

这台 Mac 已配置登录后自动启动本地服务，配置文件为 `~/Library/LaunchAgents/com.fzx.action-site.plist`。需要重新启动时执行：

```bash
launchctl kickstart -k "gui/$(id -u)/com.fzx.action-site"
```

## 添加首页下方的文字

首页 `index.html` 的 `knowledge-board` 是一块可扩展的自由画布。复制一个 `.ink-note`，修改文字和三个参数即可：

- `data-delay`：进入画布后的延迟毫秒数
- `data-size`：`large`、`medium` 或 `small`
- `data-tilt`：轻微旋转角度，例如 `-4` 或 `2`

页面使用 `IntersectionObserver`，画布进入视口后只播放一次显现动画；不需要手动改 JavaScript。
