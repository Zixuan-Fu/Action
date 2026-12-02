# Continual Learning 调研：场景、方法分类与评测

整理日期：2026-12-02。本文是本次调研的 AI 辅助整理，区别于单篇论文的个人阅读笔记。论文题名、作者、首次提交日期及来源链接已逐项核对 arXiv；“主流”是对代表性文献的定性归纳，不是论文数量或产业部署占比统计。

## 核心判断

Continual learning（CL，持续学习／终身学习）研究系统不断接收新数据、任务或交互经验时，怎样学习、保留并迁移知识与能力。核心矛盾是稳定性与可塑性，以及资源有限时如何持续更新。

经典 CL 仍以参数训练和抗遗忘为主；LLM 扩展到持续预训练、持续微调和对齐；Agent 的长期学习进一步包括事实记忆、经验、工具、程序技能和系统结构的持续更新，可以不改变 LLM 权重。相关方向有交集，但定义和评测协议并不完全统一。

一次微调、接入 RAG 或增加上下文长度，并不能单独证明持续学习。需要观察系统在任务或数据序列中的改善、保留、迁移和成本。

## 目前主要关注哪些场景

| 场景 | 持续变化的内容 | 常见路线 | 主要问题 |
| --- | --- | --- | --- |
| 视觉类别增量 | 新类别、新对象 | Replay、蒸馏、参数隔离、预训练表征加轻量模块 | 学新类、保旧类、减少新旧类别偏置 |
| 域变化与数据流 | 医院、设备、天气、用户兴趣等 | 持续训练、域适应、测试时适应 | 适应漂移、保留旧环境能力、避免错误累积 |
| LLM 知识与领域更新 | 新事实、专业语料、语言 | 持续预训练、领域适应、检索增强 | 知识时效性、旧知识与通用能力保留 |
| LLM 任务与能力扩展 | 代码、数学、指令、工具、偏好 | 持续 SFT／对齐、LoRA／adapter、replay | 新能力收益与推理、指令遵循等能力退化 |
| 多模态模型 | 新领域、任务、模态组合 | 参数高效适应、跨模态 replay／蒸馏 | 跨模态对齐、零样本能力、模态间干扰 |
| 长期助手 | 用户信息、偏好、历史事件、项目状态 | 外部记忆、摘要、RAG、记忆更新 | 准确记忆、跨会话推理、冲突更新、时间语义 |
| Agent 技能积累 | 成功经验、失败教训、工具和程序 | 经验检索、反思、技能库、代码／prompt 更新、模型训练 | 经验抽象、程序技能复用、新任务迁移 |
| 机器人与持续 RL | 操作任务、环境动力学、动作技能 | 持续 RL／模仿学习、replay、模块化策略 | 成功率、样本效率、技能迁移与保留 |

经典 CL 主要围绕抗遗忘；大模型与 Agent 文献也更强调获得了什么新能力、是否能泛化。多模态研究尤其需要检查预训练零样本能力和跨模态对齐是否退化。

## 分类轴一：数据和任务怎样变化

- **Task-incremental（Task-IL）**：依次学习任务，测试时通常提供任务身份。关注各任务保留、知识共享与任务间干扰。
- **Domain-incremental（Domain-IL）**：预测目标基本相同，输入分布变化。关注分布漂移、适应速度和跨域泛化。
- **Class-incremental（Class-IL）**：类别不断增加，测试时通常不提供任务身份，需要在所有已见类别中判断。关注遗忘、新旧类别偏置与类别混淆。

Online／offline、是否提供任务边界、是否有标签、是否允许 replay，是可与上述设定组合的协议条件。Online 通常限制数据只能访问一次或少量次数；task-free 则不提供清晰任务边界。

LLM 论文还常按持续预训练、持续指令微调、持续对齐划分，因为各阶段学习内容和退化风险不同。不能把这些训练阶段与 Task／Domain／Class 当作同一层级的互斥分类。

## 分类轴二：系统通过什么机制更新

| 路线 | 更新对象或方式 | 主要关心什么 |
| --- | --- | --- |
| Replay／rehearsal | 新旧样本共同训练；也可使用生成式回放 | 样本选择、缓冲区预算、数据质量、隐私与训练成本 |
| 正则化／蒸馏 | 限制重要参数或旧模型行为变化 | 降低干扰，同时保留学习新任务的空间 |
| 结构化／参数高效方法 | 训练 LoRA、adapter、soft prompt、路由器或新模块 | 参数隔离、路由、复用与模型增长 |
| 冻结表征加统计更新 | 更新原型、样本库、统计量或闭式分类器 | 低成本适应、存储与固定表征的能力上限 |
| 外部记忆／技能库 | 写入、检索、压缩、更新事实、轨迹、规则或程序 | 检索、冲突解决、经验抽象和迁移 |
| 混合方法 | 快速外部积累，周期性训练、蒸馏或整合模块 | 快速适应与长期巩固的配合 |

经典 CL 的主干仍是参数更新，replay 是重要基线。预训练模型与 LLM 中，参数高效适应以及与 replay／蒸馏的组合是常见路线。Agent 研究则同时涉及模型和非参数组件的演化。

**冻结 backbone 不等于 training-free**：训练 LoRA 或 soft prompt 仍是参数训练。**Test-time 只说明更新时机**：CoTTA 在测试时更新网络参数；SEAL 生成适应材料后执行梯度更新。系统部署阶段不更新权重，也不意味着它的记忆模块从未经过训练，应说明统计范围。

## 一般怎样评测

按顺序提供数据、任务或经验，在多个时间点测量新能力、旧能力、迁移和成本。在线场景常用“先预测／评测，再获得反馈并更新”的协议。闭卷参数知识与允许检索的开放系统需要分别声明可用信息。

| 维度 | 典型测量 | 回答的问题 |
| --- | --- | --- |
| 获取 | 当前任务准确率／成功率、达到目标所需样本和交互次数 | 新东西学进去了吗，学得多快？ |
| 保留 | 已见任务平均分、forgetting、backward transfer | 后续学习损失了多少旧能力？ |
| 迁移 | 相同预算下的新任务学习曲线、未见变体和技能组合 | 过去经验是否帮助新任务？ |
| 更新 | 冲突事实、最新状态、历史时间查询、拒答 | 能否替换过时信息并正确理解历史？ |
| 效率 | FLOPs、token／API 成本、延迟、存储、参数增长 | 改善的成本是多少？ |

令 $R_{t,i}$ 表示完成第 $t$ 个阶段后在任务 $i$ 上的得分，且越高越好。最终平均表现为：

$$A_T=\frac{1}{T}\sum_{i=1}^{T}R_{T,i}$$

常见的 backward transfer 定义为：

$$\mathrm{BWT}=\frac{1}{T-1}\sum_{i=1}^{T-1}(R_{T,i}-R_{i,i})$$

负值表示旧任务退化，正值表示后续学习改善了旧任务。只报告遗忘不够：一个几乎不更新的系统也可能不遗忘。前向迁移的具体定义因论文而异，应说明是新任务学习前的零样本收益，还是同预算学习曲线的改善。

LLM 还需单独测试原有推理、指令遵循、语言等通用能力。Agent 则应区分记忆问答、学会新规则和学会可执行技能；三者不能用单一记忆分数替代。

## 代表性基准与适用范围

| 基准 | 主要内容 | 解读边界 |
| --- | --- | --- |
| Split CIFAR-100、ImageNet-R 任务序列 | 类别增量与新旧类别识别 | 需统一类别划分、任务身份、预训练与回放预算 |
| [TRACE](https://arxiv.org/abs/2310.06762) | LLM 领域、多语言、代码、数学任务及通用能力退化 | 适合研究参数持续训练后的能力保留 |
| [LoCoMo](https://arxiv.org/abs/2402.17753) | 长期会话问答、事件摘要、多模态对话 | 长期对话记忆，不直接等同于程序技能增长 |
| [LongMemEval](https://arxiv.org/abs/2410.10813) | 信息提取、跨会话推理、时间推理、知识更新、拒答 | 主要测长期记忆的存取与使用 |
| [MemoryAgentBench](https://arxiv.org/abs/2507.05257) | 准确检索、测试时学习、长程理解、选择性遗忘 | 测试时学习子任务包括分类与推荐，需逐项查看任务 |
| [LifelongAgentBench](https://arxiv.org/abs/2505.11942) | 数据库、操作系统、知识图谱中的顺序交互任务 | 更接近经验复用，论文主要报告任务成功率 |
| [LIBERO](https://arxiv.org/abs/2306.03310) | 机器人长期操作学习与知识／技能迁移 | 关注动作技能、任务顺序、成功率和学习效率 |

## 面向 Agent benchmark 的设计建议

1. 分开测“记住事实／答案”“学会规则”“学会程序技能”。
2. 加入未见变体、跨任务组合、环境变化与冲突更新，检验迁移而非重复旧题。
3. 设置每任务重置、冻结系统、简单 RAG、完整历史、朴素持续微调和 replay 等适合该设定的基线。
4. 比较同难度、同预算表现；报告多个任务顺序和随机种子，避免把后半段题目更容易当作学习收益。
5. 明确允许保留的权重、上下文、记忆、代码和工具，以及跨会话和重启时的状态边界。
6. 报告学习曲线、旧任务回测和成本；自动执行／状态校验可用时优先使用，开放式判分说明规则与人工核验。

值得重点区分的是：Agent 从经验中获得的是可检索的信息，还是能在新情境下复用的能力。

## 推荐阅读顺序与来源

P0／P1／P2 是为本次调研安排的阅读优先级，不代表论文质量排名。论文年份与日期以首次 arXiv 提交为准；更新日期另外保存。

| 优先级 | 文献 | 首次提交 | 阅读目的 |
| --- | --- | --- | --- |
| P0 | [A Comprehensive Survey of Continual Learning: Theory, Method and Application](https://arxiv.org/abs/2302.00487) | 2023-01-31 | 建立 CL 的总框架 |
| P0 | [Three scenarios for continual learning](https://arxiv.org/abs/1904.07734) | 2019-04-15 | 理解任务身份和评测协议 |
| P0 | [Continual Learning for Large Language Models: A Survey](https://arxiv.org/abs/2402.01364) | 2024-02-02 | 理解 LLM 的持续预训练、微调和对齐 |
| P1 | [Continual Learning of Large Language Models: A Comprehensive Survey](https://arxiv.org/abs/2404.16789) | 2024-04-25 | 补充时间／领域与通用到专用的适应视角 |
| P1 | [Continual Learning with Pre-Trained Models: A Survey](https://arxiv.org/abs/2401.16386) | 2024-01-29 | 预训练表征下的方法和公平比较 |
| P1 | [Continual Learning for VLMs: A Survey and Taxonomy Beyond Forgetting](https://arxiv.org/abs/2508.04227) | 2025-08-06 | 多模态对齐与零样本能力保留；2026-07-30 更新 |
| P1 | [A Survey of Self-Evolving Agents: What, When, How, and Where to Evolve on the Path to Artificial Super Intelligence](https://arxiv.org/abs/2507.21046) | 2025-07-28 | 模型、上下文、工具与结构的演化；2026-01-16 更新 |
| P2 | [Continual Test-Time Domain Adaptation](https://arxiv.org/abs/2203.13591) | 2022-03-25 | CoTTA：测试时仍可进行参数训练 |
| P1 | [Self-Adapting Language Models](https://arxiv.org/abs/2506.10943) | 2025-06-12 | SEAL：生成适应材料并执行权重更新 |
| P0 | [TRACE: A Comprehensive Benchmark for Continual Learning in Large Language Models](https://arxiv.org/abs/2310.06762) | 2023-10-10 | LLM 参数持续学习的评测 |
| P2 | [Evaluating Very Long-Term Conversational Memory of LLM Agents](https://arxiv.org/abs/2402.17753) | 2024-02-27 | LoCoMo：长期会话记忆 |
| P1 | [LongMemEval: Benchmarking Chat Assistants on Long-Term Interactive Memory](https://arxiv.org/abs/2410.10813) | 2024-10-14 | 长期记忆五项能力 |
| P0 | [Evaluating Memory in LLM Agents via Incremental Multi-Turn Interactions](https://arxiv.org/abs/2507.05257) | 2025-07-07 | MemoryAgentBench：区分记忆的四项能力 |
| P0 | [LifelongAgentBench: Evaluating LLM Agents as Lifelong Learners](https://arxiv.org/abs/2505.11942) | 2025-05-17 | 顺序交互任务中的经验复用 |
| P2 | [LIBERO: Benchmarking Knowledge Transfer for Lifelong Robot Learning](https://arxiv.org/abs/2306.03310) | 2023-06-05 | 具身操作中的声明性与程序性知识迁移 |
