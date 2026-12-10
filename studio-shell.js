(() => {
  function isZh() {
    return (document.documentElement.lang || "").toLowerCase().startsWith("zh");
  }

  function renderStudioCopy() {
    const zh = isZh();
    const set = (sel, zhTxt, enTxt) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = zh ? zhTxt : enTxt;
    };
    const setHtml = (sel, zhHtml, enHtml) => {
      const el = document.querySelector(sel);
      if (el) el.innerHTML = zh ? zhHtml : enHtml;
    };

    setHtml(
      "#portal-title",
      "分子波谱，<br><em>洞微析理。</em>",
      "Molecular spectra,<br><em>decoded.</em>",
    );
    set(
      ".hero-description",
      "面向有机化学与全谱学解析的统一科学基础设施（v1.1.0）——覆盖 56 项全谱学任务、79.7% 多谱联合结构解析、毫秒级热池推理与 4B–32B 双语智能体物理闭环。",
      "An auditable full-spectrum spectroscopy ecosystem (v1.1.0)—56 active tasks across NMR, MS, IR/Raman, UV-Vis, HPLC & raw signals, 79.7% multi-spectrum elucidation, 1–6 ms warm inference, and 99.4% bilingual MCP agents.",
    );
    set("#ms-cta-workbench", "进入独立谱学空间 →", "Launch MindSpec App →");
    set("#ms-cta-chat", "接入外部 MCP Agent", "Connect External MCP");
    set("#ms-cta-paper", "技术报告 PDF ↓", "Tech Report PDF ↓");
    set("#ms-proof-1", "活跃全谱学任务 (v1.1)", "Active tasks (v1.1.0)");
    set("#ms-proof-2", "核磁热池推理耗时", "Warm NMR latency");
    set("#ms-proof-3", "多谱联合解析 Top-1", "Multi-spec Top-1");
    set("#ms-proof-4", "14B 双语智能体路由", "14B bilingual agent");

    set("#ms-nav-app", "在线应用", "Web App");
    set("#ms-nav-cap", "核心能力", "Capabilities");

    set("#ms-launch-eyebrow", "MINDSPEC WEB APP · 独立清爽对话工作空间", "MINDSPEC WEB APP · STANDALONE WORKSPACE");
    set("#ms-launch-title", "从一个分子，开始探索", "Start exploring from a single molecule");
    set(
      "#ms-launch-sub",
      "全新独立的清爽对话式网页端——保留专注无干扰的画布体验，内置 Ketcher 画分子、2D/3D 交互预览与光谱缩放图，由端砚大模型智能体自动调度 66 项 MindSpec MCP 谱学工具（完整覆盖 v1.1.0 全部 56 项谱学任务）。",
      "A calm, dedicated full-screen React workspace with in-browser Ketcher drawing, 2D/3D structure previews, zoomable spectra, and live routing across 66 MindSpec MCP tools covering all 56 v1.1.0 spectroscopy tasks.",
    );
    set("#ms-launch-btn", "打开独立网页端 →", "Open Clean Web App →");
    set("#ms-launch-mcp", "外部 Agent MCP 配置", "External MCP Guide");
    set("#ms-launch-f1", "Ketcher 在线画分子 · 2D / 3D 交互预览", "Ketcher editor · 2D / 3D viewer");
    set("#ms-launch-f2", "66 项 MCP 工具 · 1D/2D/重核 NMR · MS/EI-MS · IR/UV-Vis · HPLC · SignalNet", "66 MCP tools · All 56 v1.1.0 tasks (NMR / MS / IR / UV / HPLC / Signal)");
    set("#ms-launch-f3", "端砚 TokenPlan 免费算力直连 · 免登录即用（可选自带 API Key）", "Powered by InternAI TokenPlan · Zero-login (Optional BYOK)");
    set("#ms-launch-quick-lbl", "或带入示例问题直接跳转：", "Or jump straight in with an example:");
    set("#ms-q1", "阿司匹林 ¹H 氢谱与积分 →", "Aspirin ¹H NMR + integrals →");
    set("#ms-q2", "丁腈 2D HSQC 交叉峰 →", "Butanenitrile 2D HSQC →");
    set("#ms-q3", "槲皮素 14 峰位原子指认 →", "Quercetin 14-peak assignment →");
    set("#ms-q4", "乙醇 IR / Raman 理论光谱 →", "Ethanol IR / Raman spectra →");

    set("#ms-guide-eyebrow", "CORE CAPABILITIES · 核心能力", "CORE CAPABILITIES");
    set("#ms-guide-title", "从日常解谱到持续进化的三步闭环", "Three stages from routine analysis to self-improvement");
    set("#ms-g1-t", "统一鲁棒输入", "Robust unified input");
    set("#ms-g1-p", "直接支持手绘结构、SMILES、中英文常见分子名、实验峰表与光谱文件，自动规范化输入并校验边界。", "Accepts drawn structures, SMILES, EN/ZH molecule names, journal peak lists, and CSV/XYZ uploads with automatic validation.");
    set("#ms-g2-t", "毫秒级热池 + 精确 ¹H 积分", "Millisecond warm pool & ¹H integrals");
    set("#ms-g2-p", "常驻内存模型池覆盖 ¹H（含精确质子积分与裂分）、¹³C（67ms）、³¹P/¹⁹F/¹¹B/²⁹Si、2D HSQC、IR/Raman 与 MS/MS。", "Persistent warm workers predict ¹H (with exact integrals & multiplicity), ¹³C (67 ms), heteronuclei, 2D HSQC, IR/Raman, and MS/MS.");
    set("#ms-g3-t", "RSI 物理闭环与昇腾 910B2", "Physical RSI & Ascend 910B2");
    set("#ms-g3-p", "结合分子式、¹H 积分守恒与正向模拟 MAE 实时打分，自动沉淀高质量数据供华为昇腾 910B2 轻量化微调。", "Scores every hypothesis via formula, ¹H integral balance, and forward MAE—feeding lightweight Ascend 910B2 fine-tuning.");

    set("#ms-rsi-section-eyebrow", "SPECRSI · 物理可验证自进化闭环", "SPECRSI · VERIFIABLE PHYSICAL CLOSED LOOP");
    set("#ms-rsi-section-title", "RSI 物理闭环验证与昇腾 910B2 进化飞轮", "RSI Physical Closed Loop & Ascend 910B2 Flywheel");
    set("#rsi-card-title", "四阶段物理可验证自进化飞轮", "4-Stage Verifiable Self-Improvement Flywheel");
    set("#rsi-lbl-1", "闭环验证次数", "Closed-Loop Runs");
    set("#rsi-lbl-2", "平均 Reward", "Mean Reward");
    set("#rsi-lbl-3", "累计在线调用", "Total Online Runs");
    set("#rsi-s1-t", "智能体提出假设", "Hypothesize via Agent Harness");
    set("#rsi-s1-p", "基于实验 NMR / MS / IR 提问生成候选 SMILES 与完整 MCP 工具调用轨迹。", "Proposes candidate SMILES & MCP tool traces from NMR / MS / IR queries.");
    set("#rsi-s2-t", "毫秒级正向波谱模拟", "Forward Spectral Round-Trip");
    set("#rsi-s2-p", "常驻热推理池在 70 ms 内完成 ¹H（含积分）与 ¹³C 化学位移回推模拟。", "Warm Worker Pool simulates ¹H (with integrals) & ¹³C shifts in < 70 ms.");
    set("#rsi-s3-t", "R1 · R2 · R3 物理验证器", "Physical Verifier (R1 · R2 · R3)");
    set("#rsi-s3-p", "联合核对分子式/不饱和度（25%）、¹H 质子积分守恒（25%）与最优峰匹配 MAE（50%）。", "Scores formula/IHD (25%), ¹H integral conservation (25%), and shift MAE (50%).");
    set("#rsi-s4-t", "华为昇腾 910B2 轻量化进化", "Ascend 910B2 NPU Evolution");
    set("#rsi-s4-p", "自动沉淀高置信 SFT 样本与 DPO 偏好对，驱动双卡昇腾 910B2 HCCL 增量微调。", "Exports verified SFT traces & DPO preference pairs for 2× Ascend 910B2 HCCL fine-tuning.");
  }

  function init() {
    renderStudioCopy();
    document.addEventListener("oms:language", renderStudioCopy);
    new MutationObserver(renderStudioCopy).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
