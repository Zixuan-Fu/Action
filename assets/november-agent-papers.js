// Curated 2026-12-02 from the user's November reading list.
// Official metadata and category rationale: docs/november-agent-papers.md.
export const novemberAgentPapers = [
  {
    "id": "november-efficientskill",
    "title": "EfficientSkill: Learning Skills for Token-Efficient Multi-Turn Agents",
    "meta": "Shah et al. · 2026-11-15",
    "url": "https://arxiv.org/abs/2611.19823",
    "category": "rsi",
    "tags": [
      "training-free"
    ],
    "aliases": [
      "EfficientSkill"
    ],
    "keywords": [
      "skill optimization",
      "instruction compression",
      "token efficiency"
    ],
    "summary": "先学习有效技能，再在守住准确率的条件下压缩指令、减少轮次，并将重复代码移到工作区工具中。",
    "status": "queued",
    "notes": "",
    "authors": [
      "Shah, Deep",
      "Badhe, Sanket",
      "Kathrotia, Nehal",
      "Tiwari, Priyanka"
    ],
    "publishedAt": "2026-11-15",
    "dateType": "first-submission",
    "verifiedAt": "2026-12-02",
    "sourceCollection": "November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers",
    "abstract": "Reflective skill optimizers improve multi-turn LLM agents by revising instructions from failed and successful rollouts, yet accumulating edge-case rules bloats prompts, inflates token use, and pushes agents into long, error-prone loops. We introduce EfficientSkill, a two-step framework that first discovers a reliable skill without token penalties, and then warm-starts accuracy-guarded pruning from that skill to compress instructions, bound agent turns, and offload reusable code into workspace utilities with zero implementation prompt cost. Across four frontier, mid-tier, and open-weight models on MATH-500, ALFWorld, and SpreadsheetBench, EfficientSkill cuts output tokens over unconstrained EvoSkill on 11 of 12 configurations (by up to 80%) while raising mean accuracy on every benchmark, including +14.3 and +17.5 percentage-point gains on SpreadsheetBench with Gemini 3.8 Flash and Grok 4.1 Fast by replacing stalled loops with compact workflows. By shrinking both generated tokens and replayed history, EfficientSkill lowers total token usage and serving cost across every evaluated configuration, with or without full-prefix KV caching."
  },
  {
    "id": "november-compoundingkernel",
    "title": "CompoundingKernel: Self-Improving from Zero to First",
    "meta": "Qu et al. · 2026-11-14",
    "url": "https://arxiv.org/abs/2611.19230",
    "category": "rsi",
    "collections": [
      "infra"
    ],
    "tags": [
      "training-free",
      "coding"
    ],
    "aliases": [
      "CompoundingKernel"
    ],
    "keywords": [
      "GPU kernels",
      "verified search",
      "parallel exploration"
    ],
    "summary": "通过并行搜索、外部正确性校验和保留内核谱系，积累可复用的 GPU 内核优化成果；重点是可靠评测的吞吐量。",
    "status": "queued",
    "notes": "",
    "authors": [
      "Qu, Qian",
      "Wang, Hongyang",
      "Chen, Wenbo",
      "Li, Yichuan",
      "Liu, Jingguo",
      "Li, Xian",
      "Wang, Xuan",
      "Wen, Ruochen",
      "Fan, Leo",
      "Yan, Yiming",
      "Chen, Yutong",
      "Wang, Zheshen",
      "Dumoulin, Benoit"
    ],
    "publishedAt": "2026-11-14",
    "dateType": "first-submission",
    "verifiedAt": "2026-12-02",
    "sourceCollection": "November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers",
    "abstract": "We present CompoundingKernel, a self-improving agent system that writes GPU kernels by search. As of 2026-11-11, its generated kernels rank #1 on the public L1, L2 and Quantization boards of SOL-ExecBench (NVIDIA B200). They have held #1 on L1 since 2026-10-27, albeit a short loss on 2026-11-07. All 235 problems have a site-verified correct kernel; on the 209 public-board problems they are 4.40x faster than the benchmark's reference baseline. The search starts from zero: agents get each problem's PyTorch definition but no reference kernels or official scores. A per-problem archive outside the model holds every correct kernel and its lineage. An LLM controller reads it, picks a parent or a new design, and gives each parallel child agent one direction. Checks outside the model decide correctness. At equal wall time, it beat a coded UCB style tree on 35 of 38 problems by making 2.4x as many correct attempts. Over a thousand agents ran at once, and one warm restart fix raised their evaluation rate 3.6x. We find that the rate of reliable measurements, not the number of agents, limits how far such a search scales. Our code and kernels are available on https://huggingface.co/spaces/QianQu/CompoundingKernel-Explorer ."
  },
  {
    "id": "november-self-improvement-memory",
    "title": "Self-Improvement Memory Enables Continual Recursive Self-Improvement",
    "meta": "Yu et al. · 2026-11-13",
    "url": "https://arxiv.org/abs/2611.18856",
    "category": "rsi",
    "collections": [
      "continual-learning"
    ],
    "tags": [
      "training-free",
      "memory"
    ],
    "aliases": [
      "Self-Improvement Memory",
      "SIM"
    ],
    "keywords": [
      "continual recursive self-improvement",
      "CRSI",
      "harness optimization"
    ],
    "summary": "为优化器保留修改原因、预期与实际结果及评测环境，让 harness 优化跨数据集或模型继续积累经验。",
    "status": "queued",
    "notes": "",
    "authors": [
      "Yu, Xin",
      "Xia, Fei",
      "Pan, Jiaqi",
      "Tang, Youbao",
      "Liu, Chengzhi",
      "Yu, Adams",
      "Jiang, Sicong",
      "Chen, Yanfei",
      "Xue, Lingzhou",
      "Yu, Ting"
    ],
    "publishedAt": "2026-11-13",
    "dateType": "first-submission",
    "verifiedAt": "2026-12-02",
    "sourceCollection": "November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers",
    "abstract": "Harness optimization is often studied with a fixed policy model and benchmark. When either changes, the optimizer must decide which parts of an evolved harness to reuse or revise, but the harness alone may not explain why earlier edits were made or how they performed. In this work, we study Continual Recursive Self-Improvement (CRSI), a setting for continuing existing harness-optimization methods across compatible benchmarks or policy models. We propose Self-Improvement Memory (SIM) for the harness optimizer, rather than the task-solving policy. SIM groups edits by recurring harness problem and records their rationale, predicted and observed outcomes, and evaluation context. New attempts extend this history as optimization continues. In our experiments across four domains, SIM achieves higher final scores than harness-only and root-cause-only continuation in cross-dataset and pairwise cross-model comparisons. Across ten independent source runs in coding, paired continuations with SIM improve final scores by an average of 2.36 points over harness-only continuation ($p=0.003$)."
  },
  {
    "id": "november-somem",
    "title": "Can LLM Agents Organize Their Own Memory?",
    "meta": "Fu et al. · 2026-11-09",
    "url": "https://arxiv.org/abs/2611.11929",
    "category": "continual-learning",
    "collections": [
      "summary"
    ],
    "tags": [
      "summary",
      "training-free",
      "memory",
      "personal-agent-related"
    ],
    "aliases": [
      "SoMem",
      "Self-Organized Memory"
    ],
    "keywords": [
      "linked documents",
      "memory organization",
      "evidence links"
    ],
    "summary": "SoMem 让 Agent 用带原始证据链接的文档自行组织、总结和更新长期记忆，并按需回读历史交互。",
    "status": "queued",
    "notes": "",
    "authors": [
      "Fu, Zichuan",
      "Qi, Junjia",
      "Zhang, Wenlin",
      "Deng, Yimin",
      "Wang, Shirong",
      "Li, Jinyang",
      "Wu, Xian",
      "Zhao, Xiangyu"
    ],
    "publishedAt": "2026-11-09",
    "dateType": "first-submission",
    "verifiedAt": "2026-12-02",
    "sourceCollection": "November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers",
    "abstract": "In most LLM agents, weights are fixed after deployment, so new information must be retained in external memory. Existing approaches often rely on predefined records and fixed organizational rules, which cannot readily accommodate evolving tasks and interactions. This raises the question: can LLM agents organize their own memory using ordinary documents? We introduce self-organized memory (SoMem), a framework that stores memory in linked documents. The agent decides what to summarize, how to group related information, and when to revise existing topics, and every summary it produces stays linked to the original interactions as evidence. The runtime validates updates and automatically derives temporal, relational, and recent-memory views from the organized content. At query time, the agent chooses what to search and read, following document links and inspecting original evidence as needed. On LoCoMo, BEAM-100K, and LongMemEval-S, SoMem outperforms the strongest baseline by 2.66, 3.10, and 2.00 percentage points, respectively. The constructed memory can be reused across models, and additional reasoning effort can further improve answer quality. These findings demonstrate the feasibility of agents organizing and using their own persistent memory through ordinary documents. Code is available at: https://github.com/Qi202/SoMem."
  },
  {
    "id": "november-longcapharness",
    "title": "LongCapHarness: Capability-Guided Auto-Harnessing for Long-Context Reasoning",
    "meta": "Zhang et al. · 2026-11-07",
    "url": "https://arxiv.org/abs/2611.10463",
    "category": "summary",
    "collections": [
      "rsi"
    ],
    "tags": [
      "summary",
      "training-free"
    ],
    "aliases": [
      "LongCapHarness"
    ],
    "keywords": [
      "long-context reasoning",
      "auto-harnessing",
      "HELMET",
      "RULER"
    ],
    "summary": "通过递归改进能力原语、状态和控制逻辑增强长上下文推理，无需数据合成或模型后训练，并可迁移到其他小模型。",
    "status": "queued",
    "notes": "",
    "authors": [
      "Zhang, Tao",
      "He, Yuhang"
    ],
    "publishedAt": "2026-11-07",
    "dateType": "first-submission",
    "verifiedAt": "2026-12-02",
    "sourceCollection": "November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers",
    "abstract": "Existing methods enhancing an LLM's long-context reasoning capability often rely on data synthesis and follow-up LLM post-training. However, the data synthesis strategy and the post-training recipes are empirically driven and computationally intensive. In this work, we propose a new framework, dubbed LongCapHarness, to instead harness the underlying capabilities for long-context reasoning. The harnessing process recursively revises and updates capability primitive implementation, capability state and control logic through recursive self-improvement on the development set. With neither data synthesis nor LLM post-training, LongCapHarness is applied to Llama3-8B and transferred to Qwen2.5-3B. LongCapHarness substantially outperforms recent data-synthesis-based baselines on HELMET and RULER benchmarks; its estimated development cost is less than 50% of the estimated training costs of NExtLong and PolicyLong. We hope these results motivate further research into harnessing the latent capabilities of LLMs to solve tasks beyond their explicit training."
  },
  {
    "id": "november-guard",
    "title": "GUARD: Stabilizing Recursive Self-Improvement with Regret Guidance",
    "meta": "Zhang et al. · 2026-11-17",
    "url": "https://arxiv.org/abs/2611.23476",
    "category": "rsi",
    "collections": [
      "continual-learning"
    ],
    "tags": [
      "training-free",
      "memory"
    ],
    "aliases": [
      "GUARD"
    ],
    "keywords": [
      "regret guidance",
      "non-regression",
      "skill evolution",
      "Soft-HURT"
    ],
    "summary": "以执行前自检和方向性 regret 区分新回归与旧失败，筛选并约束 harness 自我修改，减少技能遗忘与记忆膨胀。",
    "status": "queued",
    "notes": "",
    "authors": [
      "Zhang, Minghe",
      "Kang, Xuetao",
      "Ming, Yifei",
      "Chen, Yanfei",
      "Yu, Han",
      "Zhuang, Yufan",
      "Lee, Chen-Yu"
    ],
    "publishedAt": "2026-11-17",
    "dateType": "first-submission",
    "verifiedAt": "2026-12-02",
    "sourceCollection": "November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers",
    "abstract": "Autonomous AI agents pair a frozen base model with an editable harness of prompts, skills, tool rules, and memory. Recursive self-improvement (RSI) adapts this harness from experience without weight updates, yet self-editing without external graders often backfires: reflection and scalar scores conflate what an edit newly broke with what remains unsolved, causing local regressions, skill forgetting, and memory bloat. We introduce GUARD (Grader-free Unsupervised Environment Design [UED] with Adaptive Rule Distillation), a closed-loop framework for reference-free continual harness evolution. Our key insight is to decompose each task into pre-execution self-checks and guide harness updates via directional regret. Each round grades trajectories against these checks, pinning mastered rules while prioritizing newly broken behaviors, and selects among parallel candidate edits by critic-free group-relative fitness. A Soft-HURT gate then promotes an edit only when gains outweigh regressions, scoping specialized fixes to prevent over-triggering and guaranteeing non-regression on its gated buffer. At test time, one frozen harness runs in a single pass. Across benchmarks on memory, skill evolution, continual task streams, and domain reasoning, GUARD consistently improves performance without catastrophic forgetting or memory pollution while substantially cutting deployment token usage."
  },
  {
    "id": "november-safe-personal-rsi",
    "title": "Safe Personal RSI: Evaluating and Repairing Personal-Agent Updates",
    "meta": "Pei et al. · 2026-11-18",
    "url": "https://arxiv.org/abs/2611.23651",
    "category": "rsi",
    "collections": [
      "continual-learning"
    ],
    "tags": [
      "training-free",
      "personal-agent"
    ],
    "aliases": [
      "Safe Personal RSI",
      "Kicker"
    ],
    "keywords": [
      "safety",
      "update evaluation",
      "prompt repair",
      "personal health assistant"
    ],
    "summary": "为个人助手的指令更新加入父版本对比、失败重放、回退定位与修复，在采用修改前同时检查安全性和任务表现。",
    "status": "queued",
    "notes": "",
    "authors": [
      "Pei, Jiapeng",
      "Yao, Yuhang",
      "Liu, Sitan",
      "Chen, Hanxin",
      "Li, Hao",
      "Li, Guogeng",
      "Liu, Jiapei",
      "Chen, Ruijie",
      "Lin, Hongshan",
      "Gu, Shangding",
      "Mo, Yang",
      "Shi, Tianyu"
    ],
    "publishedAt": "2026-11-18",
    "dateType": "first-submission",
    "verifiedAt": "2026-12-02",
    "sourceCollection": "November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers",
    "abstract": "Kicker is a personal health assistant. Changes to an assistant's reusable instructions can improve task handling while changing what it discloses, which requests it follows, and how it reports actions. We study Safe Personal RSI, an update-evaluation component developed for Kicker. We restrict recursive self-improvement (RSI) to prompt updates, with model weights and runtime code fixed. The procedure tests proposed and current instructions, repeats failing cases, temporarily undoes changes to guide repairs, and checks safety and task performance before adoption. If no version passes, the current instructions stay in use. Our executable benchmark contains 29 email, calendar, health, and marketplace cases, with separate probes for authorization reuse, memory, and tool-output injection. Across three models and two deliberately risky edits, the procedure rejects 20 of 21 update attempts. In repair confirmation, an admitted GPT-5.6 Luna repair reduces attack violations from 10.7% to 0% and increases safe task completion from 89.7% to 100%; a broad handwritten authority rule matches these outcomes. Under stronger attacks, a repair transferred from Qwen2.5-7B-Instruct to Qwen3-14B reduces violations from 69.0% to 17.9% and increases safe task completion from 19.5% to 64.4%. Separate runtime probes examine memory-entry deletion and identify missing local OAuth scope checks in the evaluated snapshot."
  },
  {
    "id": "november-autonomous-self-improvement",
    "title": "Do LLM Agents Still Need to Be Told How to Self-Improve?",
    "meta": "Sundaram et al. · 2026-11-17",
    "url": "https://arxiv.org/abs/2611.23219",
    "category": "rsi",
    "collections": [
      "continual-learning"
    ],
    "tags": [
      "training-free"
    ],
    "keywords": [
      "self-regulated learning",
      "curriculum",
      "skill files",
      "gameplay"
    ],
    "summary": "冻结的 LLM 仅获得资源、工具和自我改进目标，自行设计基于文本的学习流程，并测试技能向新游戏和导航任务迁移。",
    "status": "queued",
    "notes": "",
    "authors": [
      "Sundaram, Shobhita",
      "Sancaktar, Cansu",
      "Isola, Phillip"
    ],
    "publishedAt": "2026-11-17",
    "dateType": "first-submission",
    "verifiedAt": "2026-12-02",
    "sourceCollection": "November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers",
    "abstract": "LLM agents increasingly drive their own learning. Self-improvement methods delegate various components of model optimization to the models themselves. As models become more capable, this motivates a basic question: do these increasingly capable models still need us to specify how they should self-improve? In this paper we study an autonomous paradigm in which, given basic primitives, resources, and a general goal for self-improvement, agents construct their own self-learning algorithm for context-based optimization. Using the setting of gameplay as a testbed, a frozen LLM agent is given a compute budget and tools for collecting experience and updating text documents, and allowed to freely experiment without an externally imposed loop or access to real-world data. We find that sufficiently capable models do self-improve under these conditions, demonstrating strategies that align with classic cognitive frameworks for self-regulated learning and constructs from machine learning literature on self-generated curricula. Furthermore, we study the extent to which the learned text artifacts transfer to external benchmarks, observing improvement across different game horizons, mechanics, and 3D navigation."
  },
  {
    "id": "november-autorl",
    "title": "AutoRL: A Multi-Agent System towards Autonomous Reinforcement Learning",
    "meta": "Tang et al. · 2026-11-13",
    "url": "https://arxiv.org/abs/2611.17790",
    "category": "rl",
    "collections": [
      "rsi"
    ],
    "tags": [
      "rl"
    ],
    "aliases": [
      "AutoRL"
    ],
    "keywords": [
      "RL supervision",
      "training recipes",
      "multi-agent system"
    ],
    "summary": "多 Agent 持续监测强化学习训练，诊断异常、退化与停滞，并通过在线调整或检查点恢复改进训练流程。",
    "status": "queued",
    "notes": "",
    "authors": [
      "Tang, Simon",
      "Shi, Wenjie",
      "Yin, Yongjing",
      "Wang, Keheng",
      "Liu, Jialin",
      "Zhang, Zheng",
      "Lin, Linvo",
      "Xue, Xiangyuan",
      "Ren, Kan",
      "Wang, Jingang",
      "Cai, Xunliang"
    ],
    "publishedAt": "2026-11-13",
    "dateType": "first-submission",
    "verifiedAt": "2026-12-02",
    "sourceCollection": "November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers",
    "abstract": "Recursive self-improvement (RSI) is one of the most promising paths toward an AI singularity for superintelligence. Achieving this vision requires AI systems to undertake the full training pipeline for iterative improvement. Reinforcement learning (RL) plays an essential role in this cycle to improve model capabilities and generalization, yet automating RL remains difficult due to unstable training dynamics and the need for sustained supervision. We introduce AutoRL, a multi-agent system for automating RL training, as a cornerstone for future RSI. Different from conducting research by end-to-end complete experiments, AutoRL monitors the evolving training state and integrates process-level supervision and research into an ongoing RL training, following the practical workflow of an RL researcher. Specifically, AutoRL consists of three RL-specific agentic roles. Perceptors track training dynamics, rollouts, evaluation, and efficiency, triggering deliberation when they detect anomalies, degradation, or stagnation. Three complementary Proposers diagnose problems and refine candidate interventions through shared evidence and checks. The Orchestrator reviews their recommendation and applies approved changes through online hot updates or checkpoint-based resumption. Experiments on Qwen3 and LongCat-Flash-Lite demonstrate the superiority of AutoRL over static RL recipes and a general agent. The research records show that existing agents can handle unattended RL supervision and dynamic adjustment. The difficulty for future RSI lies in developing fundamental methods that are valuable for resource-consuming validation."
  },
  {
    "id": "november-iwsp",
    "title": "Interpretable weight-space programming builds transparent transformers and brain encoding models",
    "meta": "Mehta et al. · 2026-11-13",
    "url": "https://arxiv.org/abs/2611.18114",
    "category": "frontier",
    "tags": [
      "coding"
    ],
    "aliases": [
      "iWSP",
      "Interpretable Weight-Space Programming"
    ],
    "keywords": [
      "interpretability",
      "weight-space programming",
      "automated science",
      "brain encoding"
    ],
    "summary": "让 LLM Agent 直接用代码编写和迭代模型权重及特征，构造可解释的 Transformer 与脑活动编码模型，无需反向传播。",
    "status": "queued",
    "notes": "",
    "authors": [
      "Mehta, Yash",
      "Singh, Chandan",
      "Xu, Weijia",
      "Antonello, Richard J.",
      "Flinker, Adeen",
      "Mesgarani, Nima",
      "Bonner, Michael F.",
      "Jojic, Nebojsa",
      "Gao, Jianfeng"
    ],
    "publishedAt": "2026-11-13",
    "dateType": "first-submission",
    "verifiedAt": "2026-12-02",
    "sourceCollection": "November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers",
    "abstract": "Neural networks are powerful predictors, yet their opacity limits their usefulness in science, where the goal is explanation rather than mere prediction. In neuroscience, for example, deep encoding models accurately predict brain activity in response to natural stimuli, but struggle to reveal which stimulus features drive those predictions. Here we introduce interpretable weight-space programming (iWSP), a method in which an LLM agent iteratively builds interpretable models by explicitly programming their weights and features in code, without gradient-based training (backpropagation). Without backpropagation to tune parameters, the agent must draw on its prior knowledge and reason over previous trials to hypothesize, hand-craft, and refine human-interpretable computations mirroring the workflow of a human scientist. LLM audits confirm the interpretability of the hand-crafted models. We first validate iWSP by tasking it with constructing transformers for canonical benchmarks such as arithmetic and sentiment classification, finding that LLM agents can successfully craft compact, accurate networks directly. Next, we apply iWSP to build neural encoding models across vision, language, and audition. In the visual cortex, iWSP outpredicts existing interpretable baselines, uncovers distinct computations across early/higher visual areas, and generalizes to unseen data. In language fMRI, iWSP surfaces a confound in the data and in auditory ECoG, it systematically discovers interpretable acoustic features that predict neural activity. Together, these results establish iWSP as a general paradigm for aligning high predictive performance with human-interpretable scientific discovery."
  },
  {
    "id": "november-s3",
    "title": "s³: Simple Scaling of Swarms via Cooperative Multi-agent RL",
    "meta": "Jha et al. · 2026-11-05",
    "url": "https://arxiv.org/abs/2611.08615",
    "category": "rl",
    "tags": [
      "rl"
    ],
    "aliases": [
      "s3",
      "s$^3$: Simple Scaling of Swarms via Cooperative Multi-agent RL"
    ],
    "keywords": [
      "cooperative multi-agent RL",
      "swarm coordination",
      "communication"
    ],
    "summary": "通过合作式多 Agent 强化学习，让同构 Agent 自主决定独立工作、分享发现与读取消息的时机，形成协作分工。",
    "status": "queued",
    "notes": "",
    "authors": [
      "Jha, Kunal",
      "Faria, Gonçalo",
      "Li, Shuyue Stella",
      "Geng, Scott",
      "Brahman, Faeze",
      "Smith, Noah A.",
      "Tsvetkov, Yulia",
      "Kleiman-Weiner, Max",
      "Jaques, Natasha"
    ],
    "publishedAt": "2026-11-05",
    "dateType": "first-submission",
    "verifiedAt": "2026-12-02",
    "sourceCollection": "November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers",
    "abstract": "Groups can achieve more than individuals in the same amount of time, but only if their members coordinate: they must decide who works on what and what to share. However, this organization in multi-agent systems today usually comes from arbitrary, static harnesses designed a priori without adapting to agent behaviors or task specifications. We ask whether agents can instead learn to organize themselves. We introduce s$^3$, the first multi-agent reinforcement learning method in which agents decide for themselves how long to work alone and when to share findings or read teammates' messages, with no predefined organization or roles. Our s$^3$ agents learn to take different approaches, read each other's work, exhibit emergent roles that complement each other in the swarm, and generalize to bigger teams. We study both coordination, where agents must combine private information, and parallel exploration, where sharing discoveries can make search more efficient. With matched training and inference budgets, s$^3$, swarms evaluated with twice as many agents as in training solve over 25$\\times$ more coordination problems than the strongest baseline, and in exploration, communicating agents reduce repeated work by nearly 50% and outperform best-of-N by up to 9.4 percentage points. Rather than being designed in advance, s$^3$ enables organization to emerge from a shared goal. This opens the door to capable systems built from many models that learn to work together.",
    "sourceTitle": "s$^3$: Simple Scaling of Swarms via Cooperative Multi-agent RL"
  },
  {
    "id": "november-qda",
    "title": "QDA: Closed-Loop LLM Quantization Design with Agents",
    "meta": "Li et al. · 2026-11-17",
    "url": "https://arxiv.org/abs/2611.23388",
    "category": "infra",
    "tags": [],
    "aliases": [
      "QDA"
    ],
    "keywords": [
      "post-training quantization",
      "PTQ",
      "agentic design search",
      "inference"
    ],
    "summary": "Agent 按模型和精度搜索量化方案，以快速 KL 评估筛选候选，再验证长生成行为；产物兼容现有推理内核。",
    "status": "queued",
    "notes": "",
    "authors": [
      "Li, Xingyang",
      "Zhao, Tianlang",
      "Han, Song",
      "Zhu, Ligeng"
    ],
    "publishedAt": "2026-11-17",
    "dateType": "first-submission",
    "verifiedAt": "2026-12-02",
    "sourceCollection": "November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers",
    "abstract": "Post-training quantization is the standard way to serve large language models at low cost. However, the best quantization recipe differs across models and precisions. As a result, experts must redesign it for every new model, which is time-consuming and often sub-optimal. Fortunately, an LLM agent can take over this design by refining the recipe over rounds of building and evaluating candidates, so that more rounds lead to better recipes. However, evaluating one quantized reasoning model takes tens of GPU-hours, and combining methods from different codebases means porting each to the new architecture by hand. We present QDA, a system in which an agent designs the recipe for each model and precision. To make evaluation fast, QDA scores each candidate in minutes by its output KL divergence from the original model on reasoning traces that the agent never sees, and checks promising ones with long generations to catch failures such as repetition loops. To make building fast, QDA provides a library of public PTQ methods that are compatible with one another and with new model architectures. Across four reasoning models, QDA improves accuracy over the strongest public recipe by 0.9, 1.4 and 2.2 percentage points on average at W4A16, W4A8 and W3A16, using 64 GPU-hours per search. On the 320B-parameter MoE model GLM-5.3-Flash at NVFP4 W4A4, it recovers 98.3% of the FP8 model's accuracy, against 96.9% for the best vendor checkpoint. Every QDA checkpoint also runs on existing serving kernels with no inference overhead. We will release the library, the evaluator and the harness."
  },
  {
    "id": "november-autoresearch-harness",
    "title": "Demystifying the Autoresearch Harness: How Context and Skills Shape Self-Evolving Agents",
    "meta": "Tam et al. · 2026-11-20",
    "url": "https://arxiv.org/abs/2611.28244",
    "category": "rsi",
    "collections": [
      "summary"
    ],
    "tags": [
      "summary",
      "training-free",
      "coding"
    ],
    "aliases": [
      "MLEvolver"
    ],
    "keywords": [
      "autoresearch",
      "context folding",
      "skill deletion",
      "MLE-Bench",
      "KernelBench"
    ],
    "summary": "系统比较自动研究 Agent 的上下文与技能管理，发现可回读的历史记录和清理闲置技能更有效，并组合为 MLEvolver。",
    "status": "queued",
    "notes": "",
    "authors": [
      "Tam, Kelvin Kiu-Wai",
      "Nguyen, Newt Hue-Nam K.",
      "Zheng, Tianshi",
      "Mo, Yunxiang",
      "Li, Weihan",
      "Xie, Zhongwei",
      "Tang, Chiu Yeung",
      "Ho, Jui-Yu",
      "Song, Yangqiu",
      "Wong, Ginny Y.",
      "See, Simon"
    ],
    "publishedAt": "2026-11-20",
    "dateType": "first-submission",
    "verifiedAt": "2026-12-02",
    "sourceCollection": "November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers",
    "abstract": "Autoresearch agents, which autonomously design, run, and refine experiments, are accelerating scientific progress, particularly in AI research. However, existing agents rely on harnesses that combine multiple mechanisms, making it difficult to determine how individual components contribute to performance. We systematically study harness design for long-horizon, self-evolving autoresearch agents along two dimensions: context management, which determines what an agent retains from its past attempts, and skill management, which governs how it stores and reuses lessons from those attempts. Across MLE-Bench and KernelBench with gpt-oss-120b, gpt-6-luna, and gpt-6-sol, we isolate the effects of individual harness design choices by evaluating each against a recency-truncation baseline within a shared agent framework. For context management, we find that preserving individually accessible records of past attempts is more effective than maintaining a rolling summary, with context folding performing best across all six settings and improving upon the baseline by up to 19.2%. For skill management, selectively discarding persistently unused lessons is more effective on average than consolidating them or promoting them to standing rules. Building on these findings, we combine context folding and skill deletion in MLEvolver, which achieves a 72.7% medal rate on MLE-Bench Lite and a 94% $\\mathrm{fast}_1$ score on KernelBench Level 3, substantially outperforming AIDE and OpenEvolve under the same inference budget. Overall, our study distills design principles for preserving experimental history and curating reusable lessons in autoresearch harnesses, paving the way for agents that turn accumulated experience into sustained progress."
  },
  {
    "id": "november-letting-models-manage-context",
    "title": "Letting Models Manage Their Own Context: Where We Stand",
    "meta": "Devoto et al. · 2026-11-25",
    "url": "https://arxiv.org/abs/2611.34147",
    "category": "summary",
    "collections": [
      "infra"
    ],
    "tags": [
      "summary",
      "training-free"
    ],
    "aliases": [
      "Letting Models Manage Their Own Context"
    ],
    "keywords": [
      "model-driven context management",
      "NOOA",
      "context API",
      "KV cache editing"
    ],
    "summary": "让模型通过 context API 自主决定何时、压缩哪些上下文，比较准确率与 token 成本，并研究复用未修改后缀 KV cache 的推理优化。",
    "status": "queued",
    "notes": "",
    "authors": [
      "Devoto, Alessio",
      "Vem, Avinash",
      "Safavi, Tara",
      "Kariyappa, Sanjay",
      "Tseng, Yu-Hsuan",
      "Furgale, Paul",
      "Cabral, Ricardo Silveira"
    ],
    "publishedAt": "2026-11-25",
    "dateType": "first-submission",
    "verifiedAt": "2026-12-02",
    "sourceCollection": "November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers",
    "abstract": "Agent harnesses today manage context on the model's behalf: when the window fills, the harness triggers a compaction that summarizes the history. We study the alternative, \\emph{model-driven} context management, in which the model itself decides when and what to compact through a context API. We gave models control over their own context in \\nooa, NVIDIA's open source agent harness, and compared the two strategies on document research and machine learning engineering across context budgets from 8K to 512K tokens. Models that use the context API effectively reach higher accuracy, often with fewer input tokens, especially at tight budgets: \\textbf{GPT 6.1 nearly triples its score at a 32K budget} on OfficeQA Pro v2 (21\\%~$\\rightarrow$~56\\%), and \\textbf{Kimi gains with up to 41\\% fewer input tokens}. Models differ widely, however, in how often they use the API, how aggressively they compact, and when they start compacting, and prompt changes shift that timing. Finally, we show that \\textbf{inference engines can make model-driven edits cheaper}: by reusing the KV cache of the unchanged suffix after an edit, \\textbf{we cut prefill compute by up to 15\\% per request with no measurable change in accuracy}. Together, these results point to a new co-design frontier: models trained to manage their own context, served by inference engines that support KV cache editing."
  },
  {
    "id": "november-timetravelcontainer",
    "title": "TimeTravelContainer: A Live Forking Sandbox for Stateful Agent Exploration",
    "meta": "Guo et al. · 2026-11-24",
    "url": "https://arxiv.org/abs/2611.32255",
    "category": "infra",
    "tags": [],
    "aliases": [
      "TimeTravelContainer",
      "TTC"
    ],
    "keywords": [
      "live forking",
      "stateful sandbox",
      "copy-on-write",
      "agent exploration"
    ],
    "summary": "以无需 root 的写时复制容器，快速分叉进程、内存、文件系统与网络状态，支持有状态工具的回溯和并行探索。",
    "status": "queued",
    "notes": "",
    "authors": [
      "Guo, Zizheng",
      "Zhang, Yanqing",
      "Pinckney, Nathaniel",
      "Yu, Cunxi",
      "Khailany, Brucek"
    ],
    "publishedAt": "2026-11-24",
    "dateType": "first-submission",
    "verifiedAt": "2026-12-02",
    "sourceCollection": "November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers",
    "abstract": "LLM agents that drive stateful tools (e.g., interactive shells, design environments, simulation engines) frequently need to clone, backtrack, and parallelize live sessions to support exploration. However, cloning a live session today requires serializing the tool's in-memory state to disk or relaunching from scratch, both prohibitively slow for interactive exploration. Existing agent sandboxes based on microVMs or kernel patches either serialize full guest memory to storage or require privileged deployment, limiting use on shared compute farms, personal computers, and other restricted environments. We present TimeTravelContainer (TTC), a rootless container runtime that live-forks an entire running container, including processes, memory, filesystem, and network, with copy-on-write (CoW) semantics. Because the bulk of a tool session's memory is typically read-only after the fork point, clones share it automatically and only diverged pages consume additional memory. TTC requires no kernel modifications, hardware virtualization, or root privileges, and runs on all major platforms including Linux, macOS (Apple Silicon), and Windows (WSL 2), making it deployable as a portable foundation for agent harnesses. We evaluate TTC on two agentic electronic design automation (EDA) flows as representative stateful-tool workloads: MAGE (Innovus) and EvoDRC (KLayout). TTC achieves 84.1$\\times$ environment cloning speedup, 31--72% memory reduction, and 1.7--9.4$\\times$ end-to-end speedup, demonstrating that live forking removes a scaling barrier for agent-driven exploration of stateful tool environments."
  },
  {
    "id": "november-always-on-agents",
    "title": "Building always-on agents",
    "meta": "William Hu · 2026-11-13 · 官方指南",
    "url": "https://claude.com/resources/articles/building-always-on-agents",
    "category": "infra",
    "tags": [
      "memory",
      "personal-agent-related"
    ],
    "keywords": [
      "always-on agents",
      "event inbox",
      "timers",
      "permissions",
      "outbox"
    ],
    "summary": "Anthropic 官方指南：用事件收件箱、定时器、持久记忆、权限和发件箱组织跨会话运行、可恢复的常驻 Agent。",
    "status": "queued",
    "notes": "",
    "authors": [
      "Hu, William"
    ],
    "publishedAt": "2026-11-13",
    "dateType": "article",
    "verifiedAt": "2026-12-02",
    "sourceCollection": "November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers",
    "sourceName": "Anthropic",
    "abstract": "Always-on agents run indefinitely, deciding how and when to act across many sessions. This guide walks through their core primitives and how they fit together."
  },
  {
    "id": "november-lifeval",
    "title": "LifeVal: Evaluating AI Model Performance on Personalized Agentic Consumer Tasks",
    "meta": "Yang et al. · 2026-11-04",
    "url": "https://arxiv.org/abs/2611.06687",
    "category": "continual-learning",
    "tags": [
      "benchmark",
      "memory",
      "personal-agent"
    ],
    "aliases": [
      "LifeVal"
    ],
    "keywords": [
      "personalized consumer tasks",
      "long-term assistant",
      "real conversations",
      "willingness-to-pay"
    ],
    "summary": "根据用户愿意交给个人助手的生活任务构建评测，结合真实聊天、记忆和文件，衡量个性化 Agent 的任务完成能力。",
    "status": "queued",
    "notes": "",
    "authors": [
      "Yang, Jenny",
      "Proehl, Elizabeth",
      "Bharadwaj, Anjan",
      "Fan, Emily",
      "Cole, Charlotte",
      "Kim, James",
      "Brown, Noam",
      "Thacker, Phoebe",
      "Glaese, Amelia",
      "Patwardhan, Tejal"
    ],
    "publishedAt": "2026-11-04",
    "dateType": "first-submission",
    "verifiedAt": "2026-12-02",
    "sourceCollection": "November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers",
    "abstract": "We introduce LifeVal, a benchmark evaluating AI model performance on personalized agentic consumer tasks. LifeVal covers the most valuable life tasks that a personalized digital superassistant could automate, representing over 1.7 trillion US dollars in annual willingness-to-pay across 148 consumer task categories (e.g., managing finances, moving apartments, searching for a job, finding childcare). To construct our activity distribution, we conducted a new survey of willingness-to-pay for a digital superassistant across a demographically representative sample of over 3,800 consumers, cross-referencing our results against the American Time Use Survey (Bureau of Labor Statistics, 2025) and the Multinational Time Use Study (Fisher et al., 2025). For the most valuable consumer activities, we recruited task creators to create AI evaluation tasks personalized using real ChatGPT conversations and memories, reference files, and personal context. Task creators had to pass our expertise threshold (including personally completing the task multiple times and seeing the results through in their real lives for over a year) and also write a rubric, ensuring that our evaluation measured the best personalized completion for that task. All tasks had to pass at least three rounds of human quality-control before acceptance into our final evaluation sets."
  },
  {
    "id": "november-controllable-cot",
    "title": "Controllable Chains of Thought Can Reveal Less, Even Without Evasion Training",
    "meta": "Yong et al. · 2026-11-16",
    "url": "https://arxiv.org/abs/2611.21799",
    "category": "frontier",
    "tags": [
      "sft"
    ],
    "keywords": [
      "safety",
      "CoT monitoring",
      "persona-control training",
      "monitorability"
    ],
    "summary": "对不同 persona 的推理轨迹进行 SFT，即使没有规避监控的训练样例，也可能降低隐藏副任务在思维链中的可监测性。",
    "status": "queued",
    "notes": "",
    "authors": [
      "Yong, Zheng-Xin",
      "Arnav, Benjamin",
      "Wang, Miles",
      "Korbak, Tomek",
      "Watkins, Olivia"
    ],
    "publishedAt": "2026-11-16",
    "dateType": "first-submission",
    "verifiedAt": "2026-12-02",
    "sourceCollection": "November 2026: Memory, Skills & Self-Improving Agents — Top 18 Papers",
    "abstract": "Chain-of-thought (CoT) monitoring is a promising tool for detecting hidden goals, off-task behavior, and other failures in AI agents. One risk is that models could deliberately shape their reasoning to make it opaque to monitors. We stress-test this risk through persona-control training: supervised fine-tuning on mathematical reasoning traces rewritten in the voices of diverse personas. This induces a broader ability to control CoT, even though training contains no monitor-evasion examples. In covert side-task evaluations, traces in which a gpt-oss-20b model organism completes the hidden side task contain less monitorable evidence than the base model's. Averaged across evaluations and CoT lengths, weighted by side-task-success counts, the CoT monitorability metric g-mean$^2$ falls from 0.94 for the base model to 0.68 for the model organism without a hiding instruction, and to 0.22 when explicitly instructed to hide. In intervention evaluations, explicit hiding often drives monitorability near zero. The effect extends to a Kimi-K2.6 model organism in agentic environments, though hidden objectives requiring extended reasoning or longer trajectories remain more monitorable than simple single-step side tasks. We further discover that targeted transparency prompts can substantially recover monitorability, sometimes surpassing the base model. These model organisms provide a testbed for studying monitorability failures and potential mitigations. Our code can be found on https://github.com/yongzx/cot-control-model-organism."
  }
];
