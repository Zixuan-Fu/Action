# Summary 文献入库清单

核验日期：2026-12-01。共 44 篇，全部默认待读，个人总结与笔记留空。P0/P1/P2 是围绕 16A3B 的 Summary / Context Compaction 训练目标给出的阅读顺序建议。

2026-12-02 补全方法标签；下表省略每篇共有的 `summary` 标签，详见 [论文标签](paper-tags.md)。

arXiv 条目使用摘要页的正式标题与首次提交日期；ACL 条目使用正式出版版本的标题与发表月份。CompAct-Bench 项目页只确认到 2026 年，未虚构具体月份或 arXiv 编号。CompactionBench 使用 Preprints.org 的公开发布日期。

| 论文 / 原始来源 | 日期 | 优先级 | 研究方向 |
| --- | --- | --- | --- |
| [AgentFold: Long-Horizon Web Agents with Proactive Context Management](https://arxiv.org/abs/2510.24699) | 2025-10-28 | P0 | Agent Compact, sft, Midtrain |
| [ReSum: Unlocking Long-Horizon Search Intelligence via Context Summarization](https://arxiv.org/abs/2509.13313) | 2025-09-16 | P0 | Agent Compact, rl, Continuation, sft |
| [Scaling Long-Horizon LLM Agent via Context-Folding](https://arxiv.org/abs/2510.11967) | 2025-10-13 | P0 | Agent Compact, Context Folding, rl |
| [ACON: Optimizing Context Compression for Long-horizon LLM Agents](https://arxiv.org/abs/2510.00615) | 2025-10-01 | P0 | Agent Compact, Distillation, sft |
| [Scaling LLM Multi-turn RL with End-to-end Summarization-based Context Management](https://arxiv.org/abs/2510.06727) | 2025-10-08 | P0 | Agent Compact, rl, Continuation, SUPO |
| [Context as a Tool: Context Management for Long-Horizon SWE-Agents](https://arxiv.org/abs/2512.22087) | 2025-12-26 | P0 | Agent Compact, sft, Midtrain, Coding Agent, CAT |
| [CompactionRL: Reinforcement Learning with Context Compaction for Long-Horizon Agents](https://arxiv.org/abs/2607.05378) | 2026-07-06 | P0 | Agent Compact, rl, Coding Agent |
| [RECAP: Training Long-horizon LLM Agents with Context Compaction](https://arxiv.org/abs/2611.31258) | 2026-10-19 | P0 | Agent Compact, rl, Behavior Consistency |
| [AutoCompact: Learning When to Compact Context in Long-Horizon Coding Agents](https://arxiv.org/abs/2610.02163) | 2026-10-01 | P0 | Agent Compact, sft, rl, Coding Agent |
| [Self-Compacting Language Model Agents](https://arxiv.org/abs/2606.23525) | 2026-06-22 | P1 | Agent Compact, Training-free, SelfCompact |
| [ACM: Agentic Context Management for Long Horizon Tasks](https://arxiv.org/abs/2607.23809) | 2026-07-26 | P1 | Agent Compact, sft, Agent Memory |
| [Learning Agent-Compatible Context Management for Long-Horizon Tasks](https://arxiv.org/abs/2605.30785) | 2026-05-29 | P1 | Agent Compact, rl, Context Manager, AdaCoM, sft |
| [MEM1: Learning to Synergize Memory and Reasoning for Efficient Long-Horizon Agents](https://arxiv.org/abs/2506.15841) | 2025-06-18 | P0 | Agent Memory, rl, Recursive Summary |
| [MemAgent: Reshaping Long-Context LLM with Multi-Conv RL-based Memory Agent](https://arxiv.org/abs/2507.02259) | 2025-07-03 | P0 | Agent Memory, rl, Recursive Summary |
| [HiAgent: Hierarchical Working Memory Management for Solving Long-Horizon Agent Tasks with Large Language Model](https://arxiv.org/abs/2408.09559) | 2024-08-18 | P1 | Agent Memory, Hierarchical Memory |
| [MemGPT: Towards LLMs as Operating Systems](https://arxiv.org/abs/2310.08560) | 2023-10-12 | P1 | Agent Memory, Memory Architecture |
| [SWE-MEM: Learning Adaptive Memory Management for Long-Horizon Coding Agents](https://aclanthology.org/2026.emnlp-main.1312/) | 2026-10 | P0 | Agent Memory, sft, rl, Coding Agent |
| [COMPASS: Enhancing Agent Long-Horizon Reasoning with Evolving Context](https://aclanthology.org/2026.acl-long.152/) | 2026-07 | P1 | Agent Memory, Context Manager |
| [FoldAct: Efficient and Stable Context Folding for Long-Horizon Search Agents](https://arxiv.org/abs/2512.22733) | 2025-12-28 | P0 | Agent Memory, Context Folding, rl, sft |
| [ZipRL: Adaptive Multi-Turn Context Compression with Hindsight Response Replay](https://arxiv.org/abs/2605.28069) | 2026-05-27 | P1 | Agent Memory, rl, Adaptive Compression, sft |
| [StateComp: Learning When to Compress History in Long Horizon Agents](https://arxiv.org/abs/2609.27298) | 2026-09-23 | P1 | Agent Memory, Compression Timing |
| [PACE: Predictive Adaptive Context Extraction for Long-Horizon LLM Agents](https://aclanthology.org/2026.acl-long.1252/) | 2026-07 | P1 | Agent Memory, Context Selection |
| [The Complexity Trap: Simple Observation Masking Is as Efficient as LLM Summarization for Agent Context Management](https://arxiv.org/abs/2508.21433) | 2025-08-29 | P0 | Trajectory Compression, Observation Masking, Baseline |
| [Reducing Cost of LLM Agents with Trajectory Reduction](https://arxiv.org/abs/2509.23586) | 2025-09-28 | P1 | Trajectory Compression, Training-free, Coding Agent, AgentDiet |
| [SWE-Pruner: Self-Adaptive Context Pruning for Coding Agents](https://arxiv.org/abs/2601.16746) | 2026-01-23 | P1 | Trajectory Compression, Context Pruning, Coding Agent, sft |
| [CliffCompaction: Cost-Efficient Compaction for Long-Horizon Coding Agents](https://arxiv.org/abs/2609.26779) | 2026-09-22 | P1 | Trajectory Compression, Training-free, Coding Agent |
| [Prune the Summary, Not the History: Source-Judged Compaction for Long-Horizon Agents](https://arxiv.org/abs/2610.20927) | 2026-10-14 | P1 | Trajectory Compression, Faithfulness, Training-free, SJC |
| [Towards Reliable Context Compression for Long-Horizon Agents: An Empirical Study of Execution Instability](https://arxiv.org/abs/2608.06503) | 2026-08-06 | P1 | Trajectory Compression, Evaluation, Reliability, TRACE |
| [LLMLingua: Compressing Prompts for Accelerated Inference of Large Language Models](https://arxiv.org/abs/2310.05736) | 2023-10-09 | P2 | Prompt Compression, Token Pruning, sft |
| [LongLLMLingua: Accelerating and Enhancing LLMs in Long Context Scenarios via Prompt Compression](https://arxiv.org/abs/2310.06839) | 2023-10-10 | P2 | Prompt Compression, Long Context |
| [LLMLingua-2: Data Distillation for Efficient and Faithful Task-Agnostic Prompt Compression](https://arxiv.org/abs/2403.12968) | 2024-03-19 | P1 | Prompt Compression, Distillation, Faithfulness, sft |
| [RECOMP: Improving Retrieval-Augmented LMs with Compression and Selective Augmentation](https://arxiv.org/abs/2310.04408) | 2023-10-06 | P1 | Prompt Compression, RAG, Task-aware Compression, sft |
| [Memory-R1: Enhancing Large Language Model Agents to Manage and Utilize Memories via Reinforcement Learning](https://arxiv.org/abs/2508.19828) | 2025-08-27 | P1 | Prompt Compression, Agent Memory, rl |
| [Learning to summarize from human feedback](https://arxiv.org/abs/2009.01325) | 2020-09-02 | P2 | 基础 Summary, RLHF, sft, rl |
| [Recursively Summarizing Books with Human Feedback](https://arxiv.org/abs/2109.10862) | 2021-09-22 | P1 | 基础 Summary, Recursive Summary, RLHF, sft, rl |
| [Summ^N: A Multi-Stage Summarization Framework for Long Input Dialogues and Documents](https://arxiv.org/abs/2110.10150) | 2021-10-16 | P2 | 基础 Summary, Hierarchical Summary, sft |
| [BookSum: A Collection of Datasets for Long-form Narrative Summarization](https://arxiv.org/abs/2105.08209) | 2021-05-18 | P2 | 基础 Summary, Dataset |
| [Recursively Summarizing Enables Long-Term Dialogue Memory in Large Language Models](https://arxiv.org/abs/2308.15022) | 2023-08-29 | P1 | 基础 Summary, Recursive Summary, Dialogue Memory |
| [CompAct-Bench: A Benchmark for Working-Context Compaction in Long-Horizon Agent Tasks](https://compaction-eval.github.io/CompAct-Bench/) | 2026 | P0 | Benchmark, Evaluation, Continuation |
| [Benchmarking Long-Horizon Agent Context Compaction with CompactionBench](https://www.preprints.org/manuscript/202611.0780) | 2026-11-09 | P1 | Benchmark, Evaluation, Coding Agent |
| [Compact-Bench: Measuring What Context Compaction Costs Long-Horizon Coding Agents](https://arxiv.org/abs/2610.31710) | 2026-10-22 | P1 | Benchmark, Evaluation, Coding Agent |
| [Context Compression for LLM Agents: A Survey of Methods, Failure Modes, and Evaluation](https://aclanthology.org/2026.emnlp-main.2396/) | 2026-10 | P1 | Survey, Context Compression |
| [What to Keep, What to Forget: A Rate--Distortion View of Memory Compaction in LLMs and Agents](https://arxiv.org/abs/2607.08032) | 2026-07-09 | P2 | Theory, Rate-Distortion |
| [A Survey on the Memory Mechanism of Large Language Model based Agents](https://arxiv.org/abs/2404.13501) | 2024-04-21 | P2 | Survey, Agent Memory |

## 标题与年份修正

- AgentDiet 的原始论文标题为 Reducing Cost of LLM Agents with Trajectory Reduction，AgentDiet 保留为可搜索 tag。
- SummN 在 arXiv 的标题写作 Summ^N，首次提交于 2021 年；2022 年是会议出版年份。
- 对话递归摘要论文首次公开于 2023 年；2025 年是后续期刊版本时间。
- Towards Reliable Context Compression 使用所链接 arXiv 页的当前标题（原清单写作 Toward）。
- 没有把项目合集作为论文导入，也没有照搬上一段对话里未经此处核实的模型参数或成绩。

## 迁移行为

- 入口页面第一次加载时导入，沿用 xing-paper-library 数组格式。
- 原记录按原样保留，以规范化标题或来源 URL 去重，arXiv PDF/HTML、版本号视为同篇。
- ID 冲突时只调整新增条目的 ID；不改动旧条目的链接、分类、状态、笔记或自定义字段。
- 迁移前的原始字符串备份在 xing-paper-library:summary-20261201:backup。
- 迁移完成标记为 xing-paper-library:summary-20261201；刷新不会重复导入，也不会恢复用户后来删除的条目。
- 无法解析原存储或写入失败时不会标记完成；原来的只读保护仍生效。
