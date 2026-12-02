# November 2026：Memory、Skills 与 Self-Improving Agents 入库清单

整理及来源核验日期：2026-12-02。来源为用户粘贴的《November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers》，以及单独指定的《Letting Models Manage Their Own Context》。

单独指定的论文完整题名为 **Letting Models Manage Their Own Context: Where We Stand**，arXiv 编号 **2611.34147**，已包含在附件中，因此共入库 **18 个唯一条目：17 篇论文、1 篇 Anthropic 官方指南**。与此前发布的 83 个条目按规范化来源和题名检查，没有重合，标准初始库新增后共 101 条。

论文题名、作者、首次提交日期与摘要逐项读取 arXiv 官方摘要页的 citation 元数据；官方指南读取 Claude 原文，作者为 William Hu，发表于 2026-11-13。列表中 s³ 的上标作纯文字排版，原始 LaTeX 题名保存在 sourceTitle 与别名中。本文不声称已阅读全文。附件有三条只有截断转述，相关条目的简介依据重新获取的官方原文／摘要整理；尤其 2611.34147 是现有模型的上下文管理实验和 KV cache 编辑研究，训练与推理协同设计是其展望，不能据此贴 sft 或 rl。

## 分栏原则

沿用六个现有栏目。Summary 收上下文压缩、管理及紧密相关的记忆组织；RSI 收技能和 harness 自我改进；continual learning 收跨交互的记忆、持续技能演化与长期个人助手评测；RL 收强化学习训练与协作学习；infra 收量化、GPU 内核、沙箱和常驻 Agent 架构；前沿模型收可解释模型构建与模型行为／监控研究。分栏是本次阅读管理的编辑判断，不代表作者统一采用的分类。

每篇只有一个主栏目，相关主题用 collections 关联，同一论文可在相关栏目出现，“全部文章”仍只计一次。已有个人条目保留主栏目，仅追加所需关联与少量通用标签。细节词与简称存到 keywords／aliases，不增加新的筛选标签；Summary 中的关联条目也带 summary。sft、rl 依据实际方法：AutoRL 和 s³ 使用 rl，persona-control 的 CoT 论文使用 sft；GUARD 的群体相对候选评分、搜索式改进不因此标为 rl。training-free 表示该方法保持被使用的 LLM 权重冻结，并非整个系统没有优化成本。iWSP 直接构造新网络权重，QDA 变换量化权重，均未简单标为 training-free。

personal-agent 用于明确的个人助手更新或个性化任务，personal-agent-related 用于通用记忆／常驻 Agent 基础能力，沿用已有规则。短简介由 AI 根据公开来源整理，单篇个人笔记 notes 留空，默认待读。

## 来源与栏目

| 题名 | 首次公开日期 | 主栏目 | 关联栏目 | 标签 |
| --- | --- | --- | --- | --- |
| [EfficientSkill: Learning Skills for Token-Efficient Multi-Turn Agents](https://arxiv.org/abs/2611.19823) | 2026-11-15 | RSI | — | training-free |
| [CompoundingKernel: Self-Improving from Zero to First](https://arxiv.org/abs/2611.19230) | 2026-11-14 | RSI | infra | training-free、coding |
| [Self-Improvement Memory Enables Continual Recursive Self-Improvement](https://arxiv.org/abs/2611.18856) | 2026-11-13 | RSI | continual learning | training-free、memory |
| [Can LLM Agents Organize Their Own Memory?](https://arxiv.org/abs/2611.11929) | 2026-11-09 | continual learning | Summary | summary、training-free、memory、personal-agent-related |
| [LongCapHarness: Capability-Guided Auto-Harnessing for Long-Context Reasoning](https://arxiv.org/abs/2611.10463) | 2026-11-07 | Summary | RSI | summary、training-free |
| [GUARD: Stabilizing Recursive Self-Improvement with Regret Guidance](https://arxiv.org/abs/2611.23476) | 2026-11-17 | RSI | continual learning | training-free、memory |
| [Safe Personal RSI: Evaluating and Repairing Personal-Agent Updates](https://arxiv.org/abs/2611.23651) | 2026-11-18 | RSI | continual learning | training-free、personal-agent |
| [Do LLM Agents Still Need to Be Told How to Self-Improve?](https://arxiv.org/abs/2611.23219) | 2026-11-17 | RSI | continual learning | training-free |
| [AutoRL: A Multi-Agent System towards Autonomous Reinforcement Learning](https://arxiv.org/abs/2611.17790) | 2026-11-13 | RL | RSI | rl |
| [Interpretable weight-space programming builds transparent transformers and brain encoding models](https://arxiv.org/abs/2611.18114) | 2026-11-13 | 前沿模型 | — | coding |
| [s³: Simple Scaling of Swarms via Cooperative Multi-agent RL](https://arxiv.org/abs/2611.08615) | 2026-11-05 | RL | — | rl |
| [QDA: Closed-Loop LLM Quantization Design with Agents](https://arxiv.org/abs/2611.23388) | 2026-11-17 | infra | — | — |
| [Demystifying the Autoresearch Harness: How Context and Skills Shape Self-Evolving Agents](https://arxiv.org/abs/2611.28244) | 2026-11-20 | RSI | Summary | summary、training-free、coding |
| [Letting Models Manage Their Own Context: Where We Stand](https://arxiv.org/abs/2611.34147) | 2026-11-25 | Summary | infra | summary、training-free |
| [TimeTravelContainer: A Live Forking Sandbox for Stateful Agent Exploration](https://arxiv.org/abs/2611.32255) | 2026-11-24 | infra | — | — |
| [Building always-on agents](https://claude.com/resources/articles/building-always-on-agents) | 2026-11-13 | infra | — | memory、personal-agent-related |
| [LifeVal: Evaluating AI Model Performance on Personalized Agentic Consumer Tasks](https://arxiv.org/abs/2611.06687) | 2026-11-04 | continual learning | — | benchmark、memory、personal-agent |
| [Controllable Chains of Thought Can Reveal Less, Even Without Evasion Training](https://arxiv.org/abs/2611.21799) | 2026-11-16 | 前沿模型 | — | sft |

本批按主栏目分布：RSI 7、Summary 2、continual learning 2、RL 2、infra 3、前沿模型 2。计入关联后，新增可见数为：RSI 9、infra 5、continual learning 6、Summary 4、RL 2、前沿模型 2；这些数字相加会包含同篇论文的多个栏目，不能当作新增总数。

## 导入与去重

数据在 assets/november-agent-papers.js。列表与详情页加载时，在现有导入和标签迁移之后执行一次性导入，标记为 xing-paper-library:november-agents-20261202；修改前的原始浏览器库备份到同名 :backup，完成标记最后写入。

按标题、已核验别名及规范化来源去重；arXiv 的 abs／pdf／html、export 域名、版本、查询参数和片段统一识别。已有记录保留 ID、主栏目、顺序、状态、笔记、图片引用、个人简介和自定义字段；仅补充栏目关联和本批已核验标签。已删除记录参与去重，不会被重新建档或恢复。导入标记完成后不反复覆盖个人编辑。损坏数据、备份失败或保存失败均不写完成标记，避免覆盖原数据，并允许重试。

发布后各浏览器首次刷新时各自导入。个人数据仍只保存在当前浏览器，不通过此次发布上传或同步。
