# 论文标签

2026-12-02 调整：65 篇 Summary 合集论文统一带 `summary`；通用训练方法标签统一为小写 `sft`、`rl`。专题、简称、优先级和个人标签保留。一篇论文可以同时有这三个标签，筛选时取交集。

方法标签依据论文自身采用的训练方法，包括其压缩器或上下文管理器的训练；只在相关工作或未来工作中提到某种方法不算。`sft` 包括指令微调、监督蒸馏、行为克隆及压缩模型的监督微调；`rl` 表示实际的策略强化学习训练。Reflexion 的 verbal reinforcement learning 不更新模型权重，因此不据此加 `rl`。

本次补全依据如下（来源沿用两份入库清单中的公开原始论文）：

| 论文 | 补充标签 | 依据 |
| --- | --- | --- |
| ReSum | `sft` | ReSumTool-30B 在教师摘要上进行监督微调，见附录 E.2；执行 agent 的原有 `rl` 保留 |
| ACON | `sft` | 小模型压缩器以输入输出对和交叉熵进行监督蒸馏，见 §3.4 |
| AdaCoM | `sft` | 上下文管理器先 SFT warm-up，再 GRPO，见 Training overview |
| FoldAct | `sft` | Local RAG 与 Web Search 均有 SFT 初始化 |
| ZipRL | `sft` | §3.1 Cold Start 在 1,155 条示范轨迹上 SFT，再进行 RL |
| SWE-Pruner | `sft` | 监督训练 neural skimmer，微调 Qwen3-Reranker 的最后两层及剪枝模块，见附录 D.1 |
| LLMLingua | `sft` | 使用教师生成数据进行 instruction tuning，完成分布对齐 |
| LLMLingua-2 | `sft` | 在蒸馏得到的 token 标签上微调 XLM-RoBERTa / mBERT 压缩器 |
| RECOMP | `sft` | 抽取压缩器对比训练，以及抽象压缩器的教师数据监督微调 |
| Learning to summarize from human feedback | `sft`, `rl` | 监督摘要模型初始化后，通过 PPO 优化人类偏好奖励 |
| Recursively Summarizing Books with Human Feedback | `sft`, `rl` | §2.3.3 使用交叉熵行为克隆及人类偏好奖励的 RL |
| Summ^N | `sft` | 为每个阶段分别监督训练 BART / T5 / PEGASUS 摘要模型 |
| ICAE | `sft` | 自编码预训练后在指令数据上微调 |

浏览器升级使用独立的一次性迁移 `xing-paper-library:tags-20261202`。修改前的原始字符串保存在 `xing-paper-library:tags-20261202:backup`。按规范化来源、标题或已核验别名匹配论文，只更新标签，不依赖 seed ID；保留笔记、状态、分类、自定义字段及已删除状态。备份或保存失败时不写完成标记，允许重试。

今后保存 Summary 分类文章时自动补 `summary`；输入 `SFT`、`RL` 或 `Summary` 会统一为小写并去重。新增论文的方法标签仍根据实际方法填写。
