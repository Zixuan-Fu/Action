# 飞书补充文献入库清单

核验日期：2026-12-01。核对文档第 3410 版中的论文引用，共 36 篇：35 篇有论文链接，另有正文点名的 Recursive Language Models。与原有 44 篇 Summary 文献按规范化标题和 arXiv 编号去重后，跳过 15 篇，新增 21 篇。Summary 合集为 65 篇。

2026-12-02 补全方法标签；下表省略每篇共有的 `summary` 标签，详见 [论文标签](paper-tags.md)。

这里只记录公开论文元数据，不收录内部实验、讨论、评论或运行信息。官方 arXiv 摘要页提供正式标题、作者与首次提交日期；不以版本更新时间替代首发时间。新增条目均为待读，个人总结与笔记留空。优先级和研究方向 tag 为阅读编排建议。

## 新增 21 篇

| 论文 / 原始来源 | 首次提交 | 优先级 | 研究方向 |
| --- | --- | --- | --- |
| [Slipstream: Trajectory-Grounded Compaction Validation for Long-Horizon Agents](https://arxiv.org/abs/2605.08580) | 2026-05-09 | P0 | Agent Compact, Compaction Validation, Asynchronous Compaction, Training-free |
| [Beyond Compaction: Structured Context Eviction for Long-Horizon Agents](https://arxiv.org/abs/2606.11213) | 2026-05-01 | P1 | Agent Compact, Context Eviction, Training-free, CWL |
| [Context Compaction Theory](https://arxiv.org/abs/2608.01326) | 2026-08-02 | P2 | Theory, Context Compression |
| [You don't need long context](https://arxiv.org/abs/2611.05306) | 2026-11-03 | P0 | Agent Compact, Single-Action Compaction, SAC |
| [Active Context Compression: Autonomous Memory Management in LLM Agents](https://arxiv.org/abs/2601.07190) | 2026-01-12 | P1 | Agent Compact, Active Context Management, Training-free |
| [Memex(RL): Scaling Long-Horizon LLM Agents via Indexed Experience Memory](https://arxiv.org/abs/2603.04257) | 2026-03-04 | P0 | Agent Memory, sft, rl, Indexed Memory, MemexRL |
| [LongSeeker: Elastic Context Orchestration for Long-Horizon Search Agents](https://arxiv.org/abs/2605.05191) | 2026-05-06 | P1 | Agent Compact, sft, Context Management |
| [ContextPilot: Teaching Agents for Proactive Context Management via Fine-grained RL](https://arxiv.org/abs/2608.28476) | 2026-08-28 | P0 | Agent Compact, sft, rl, Context Management |
| [MemoryWalker: Stop Training Agents on Contexts They Never Saw](https://arxiv.org/abs/2609.00865) | 2026-09-01 | P0 | Agent Compact, rl, Training Replay, MemoryWalker |
| [Context Language Models](https://arxiv.org/abs/2609.37725) | 2026-09-29 | P0 | Agent Compact, rl, Context Management, CLM |
| [GACC-Bench: Benchmarking Goal-Adaptive Context Compression Ability across Large Language Models](https://arxiv.org/abs/2610.21893) | 2026-10-15 | P0 | Benchmark, Evaluation, Goal-Adaptive Compression |
| [KEEP-Bench: Evaluating Evidence Preservation in Context Compression](https://arxiv.org/abs/2610.26827) | 2026-10-19 | P0 | Benchmark, Evaluation, Evidence Preservation |
| [TPBench: A Turning-Point Benchmark for Dialogue Compression](https://arxiv.org/abs/2610.02736) | 2026-10-02 | P1 | Benchmark, Evaluation, Dialogue Compression |
| [Evaluating Context Compaction on the Questions That Come Later](https://arxiv.org/abs/2610.27301) | 2026-10-19 | P0 | Benchmark, Evaluation, Future Queries |
| [In-context Autoencoder for Context Compression in a Large Language Model](https://arxiv.org/abs/2307.06945) | 2023-07-13 | P2 | Prompt Compression, Latent Memory, ICAE, sft |
| [Agentic Memory: Learning Unified Long-Term and Short-Term Memory Management for Large Language Model Agents](https://arxiv.org/abs/2601.01885) | 2026-01-05 | P1 | Agent Memory, rl, Memory Management, AgeMem |
| [Remember When It Matters: Proactive Memory Agent for Long-Horizon Agents](https://arxiv.org/abs/2607.08716) | 2026-07-09 | P1 | Agent Memory, Proactive Memory, sft, rl |
| [Reflexion: Language Agents with Verbal Reinforcement Learning](https://arxiv.org/abs/2303.11366) | 2023-03-20 | P2 | Agent Memory, Reflection, Verbal Reinforcement Learning |
| [Generative Agents: Interactive Simulacra of Human Behavior](https://arxiv.org/abs/2304.03442) | 2023-04-07 | P2 | Agent Memory, Reflection, Generative Agents |
| [LongMemEval: Benchmarking Chat Assistants on Long-Term Interactive Memory](https://arxiv.org/abs/2410.10813) | 2024-10-14 | P1 | Benchmark, Evaluation, Long-Term Memory |
| [Recursive Language Models](https://arxiv.org/abs/2512.24601) | 2025-12-31 | P1 | Context Management, Recursive Inference, RLM |

Recursive Language Models 在文档中仅以名称提及，已补上其正式来源。Beyond Compaction 的摘要页当前标注首次提交为 2026-05-01，沿用原始来源日期。AgeMem、MemexRL、CWL、ICAE、CLM 等简称作为别名保留，支持检索与导入去重。

## 已有 15 篇，跳过重复导入

| 文档中的名称 | 库内论文 |
| --- | --- |
| LLMLingua | [LLMLingua: Compressing Prompts for Accelerated Inference of Large Language Models](https://arxiv.org/abs/2310.05736) |
| LongLLMLingua | [LongLLMLingua: Accelerating and Enhancing LLMs in Long Context Scenarios via Prompt Compression](https://arxiv.org/abs/2310.06839) |
| LLMLingua-2 | [LLMLingua-2: Data Distillation for Efficient and Faithful Task-Agnostic Prompt Compression](https://arxiv.org/abs/2403.12968) |
| ReSum / ReSum-GRPO | [ReSum: Unlocking Long-Horizon Search Intelligence via Context Summarization](https://arxiv.org/abs/2509.13313) |
| SUPO | [Scaling LLM Multi-turn RL with End-to-end Summarization-based Context Management](https://arxiv.org/abs/2510.06727) |
| ACON | [ACON: Optimizing Context Compression for Long-horizon LLM Agents](https://arxiv.org/abs/2510.00615) |
| CompactionRL | [CompactionRL: Reinforcement Learning with Context Compaction for Long-Horizon Agents](https://arxiv.org/abs/2607.05378) |
| Context-Folding / FoldGRPO | [Scaling Long-Horizon LLM Agent via Context-Folding](https://arxiv.org/abs/2510.11967) |
| AgentFold | [AgentFold: Long-Horizon Web Agents with Proactive Context Management](https://arxiv.org/abs/2510.24699) |
| FoldAct | [FoldAct: Efficient and Stable Context Folding for Long-Horizon Search Agents](https://arxiv.org/abs/2512.22733) |
| ZipRL | [ZipRL: Adaptive Multi-Turn Context Compression with Hindsight Response Replay](https://arxiv.org/abs/2605.28069) |
| AdaCoM | [Learning Agent-Compatible Context Management for Long-Horizon Tasks](https://arxiv.org/abs/2605.30785) |
| AutoCompact: Learning When to Compact Context in Long-Horizon Coding Agents | [AutoCompact: Learning When to Compact Context in Long-Horizon Coding Agents](https://arxiv.org/abs/2610.02163) |
| MEM1 | [MEM1: Learning to Synergize Memory and Reasoning for Efficient Long-Horizon Agents](https://arxiv.org/abs/2506.15841) |
| MemGPT | [MemGPT: Towards LLMs as Operating Systems](https://arxiv.org/abs/2310.08560) |

## 导入与数据保护

- 21 篇新增数据位于 `assets/feishu-papers.js`，独立于原有 44 篇迁移。
- 使用独立完成标记 `xing-paper-library:feishu-20261201`，已经导入原合集的浏览器也能收到增量。
- 现有数据的原始字符串先备份到 `xing-paper-library:feishu-20261201:backup`；原 Summary 备份与完成标记保持独立。
- 按正式标题、已核验别名或规范化来源去重；arXiv 的 abs/pdf/html、export 主机、版本号与锚点视为同篇。
- 保留已有记录的 ID、标题、分类、阅读状态、总结、笔记和自定义字段。新增 ID 冲突时只调整新 ID。
- 不恢复此前删除的原合集条目；本次导入完成后，刷新也不会恢复随后删除的新增条目。
- 损坏的旧数据不被替换；备份、保存或标记失败时保留可重试状态。
- GitHub 仓库、数据集、harness 文档与团队博客作为非论文参考，不重复建成论文条目。
