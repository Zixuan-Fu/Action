# continual learning 中的 Personal Agent 标签

核验日期：2026-12-02。范围为 `main` 发布的 continual learning 专题：16 个条目，其中 1 篇 AI 辅助调研导读、15 篇论文。以下是按论文内容做的主题判断，不是作者统一采用的研究分类。

`personal-agent` 表示明确涉及面向个人用户的长期交互、个人信息记忆或个性化 Agent；`personal-agent-related` 表示研究可用于个人助手的通用记忆或技能持续学习，但没有以个人用户建模为主要评测目标。两种标签分别筛选，不重复计数。

| 标签 | 论文 | 核验依据 |
| --- | --- | --- |
| `personal-agent` | [LoCoMo — Evaluating Very Long-Term Conversational Memory of LLM Agents](https://arxiv.org/abs/2402.17753) | 以 persona 与时间事件为基础生成长期、多会话对话，评测个人经历与事件的记忆和推理。与长期个人助手直接相关，但数据主要是合成的 Agent 间对话，不是个人助理执行任务的基准。 |
| `personal-agent` | [LongMemEval](https://arxiv.org/abs/2410.10813) | 明确以 user–assistant 长期聊天历史和个性化回答为场景，评测跨会话记忆、时间推理和知识更新。 |
| `personal-agent` | [A Survey of Self-Evolving Agents](https://arxiv.org/html/2507.21046v4#S8.SS1) | §8.1 “Personalize AI Agents” 明确讨论用户偏好、冷启动、用户画像、个性化规划与长期记忆。属于综合综述中的专题讨论，不是全篇仅研究个人助手。 |
| `personal-agent-related` | [MemoryAgentBench](https://arxiv.org/abs/2507.05257) | 研究增量多轮交互中的检索、测试时学习、长程理解和选择性遗忘；可用于个人助手记忆，但通用 memory agent 不能直接等同于 personal agent。 |
| `personal-agent-related` | [LifelongAgentBench](https://arxiv.org/abs/2505.11942) | 研究数据库、操作系统和知识图谱任务中的经验积累与技能迁移；可借鉴到个人助手，但没有专门评估用户偏好或个人历史。 |

结论：**3/15 篇论文明确涉及 Personal Agent，另有 2/15 篇能力相关；宽口径共 5/15 篇（33.3%）。** 若以页面全部 16 个条目为分母，则分别为 3/16 与 5/16。调研导读未计入论文数，也未贴主题标签。

其余 10 篇关注通用 CL 设定与方法、LLM/VLM 参数适应、TRACE 或机器人学习，未因“可能用于个人助手”而泛贴标签。SEAL 也未因其自适应能力被自动归为个性化 Agent。

标签追加到原有标签中；LongMemEval 仍复用 Summary 条目，不重复建论文。页面加载时在专题导入之后执行一次性迁移 `xing-paper-library:personal-agent-tags-20261202`，先备份原始记录到同名 `:backup`，按标题、别名或规范化来源匹配，保留笔记、状态、分类、附件引用、删除状态和个人标签。已有浏览器刷新即可获得标签；完成后不反复覆盖用户编辑。
