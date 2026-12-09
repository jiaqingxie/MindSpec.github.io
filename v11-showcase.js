/* MindSpec v1.1.0 Interactive Full-Spectrum (56 Tasks) & 4B-32B Dual Scaling Showcase */
(() => {
  "use strict";

  const TASKS_V11 = [
    { id: 39, cat: "nmr", branchZh: "1D 核磁 · 氮谱", branchEn: "1D NMR", nameZh: "1D ¹⁵N 化学位移前向预测", nameEn: "1D ¹⁵N NMR Forward", data: "nmrshiftdb2 + WanJuan (5-fold CV, N=190)", base: "Raw Mixed 93.0 / Std Env 80.8 ppm", res: "64.15 [55.1, 73.6] ppm (R²=0.473)", noteZh: "数据取证：修复 20% CH₃NO₂/NH₃ 混用基准 (+380.5 ppm)，MAE −31.0% (显著)", noteEn: "Forensics: 20% CH₃NO₂ vs NH₃ mix fixed (+380.5 ppm), −31.0% MAE (sig.)", hi: true },
    { id: 40, cat: "nmr", branchZh: "1D 核磁 · 裂分", branchEn: "1D NMR", nameZh: "标量 J 耦合与实测 ¹H 裂分谱", nameEn: "Scalar J-Coupling (40a Asn / 40b Exp ¹H)", data: "nmrshiftdb2 (244) / WanJuan (2,728)", base: "40a PairMed 10.34 / 40b Ridge 1.748 Hz", res: "40b Hybrid 1.437 [1.40, 1.48] Hz", noteZh: "实测 ¹H J 谱较 Ridge 显著降低 −0.311 Hz；40a 诚实报告小样本边界", noteEn: "40b sig. vs Ridge (−0.311 Hz); 40a candid small-N heterogeneous boundary", hi: false },
    { id: 41, cat: "nmr", branchZh: "2D 核磁", branchEn: "2D NMR", nameZh: "2D HMBC 远程相关前向预测", nameEn: "2D NMR HMBC Forward", data: "Public BMRB (te=56, 2D tr=3,207)", base: "Lookup 2D-CPE 2.676 (¹H 0.737)", res: "2D-CPE 2.318 [2.25, 2.40] (¹H 0.264)", noteZh: "100% 公开 BMRB 实测：¹H −64.2%、¹³C −52.3% MAE (显著)", noteEn: "100% public BMRB: −64.2% ¹H MAE, −52.3% ¹³C MAE (sig.)", hi: false },
    { id: 42, cat: "nmr", branchZh: "2D 核磁", branchEn: "2D NMR", nameZh: "2D COSY 前向与实测 HSQC 检索", nameEn: "2D COSY/TOCSY Fwd & HSQC-Atlas Retrieval", data: "BMRB (20) / HSQC-Atlas CC-BY (G=1,024)", base: "COSY 2.046 / Ridge R@1 14.65%", res: "COSY 1.524 / HSQC R@1 42.97% [40.0, 46.0]", noteZh: "COSY ¹H −65.3%；天然产物 2D 检索达 Ridge 2.93× (R@10 78.3%)", noteEn: "COSY −65.3% ¹H; HSQC-Atlas NP retrieval 2.93× Ridge (R@10 78.3%)", hi: true },
    { id: 43, cat: "ms", branchZh: "气相质谱", branchEn: "GC-MS", nameZh: "70 eV EI-MS (GC-MS) 正向与检索", nameEn: "70 eV EI-MS (GC-MS) Fwd & Retrieval", data: "MassBank GC-EI (tr=600 / te=99)", base: "Ridge Cos 0.293 / Fwd-Sim R@1 17.2%", res: "Cos 0.307 [0.26, 0.35] / R@1 26.3%", noteZh: "补齐 GC-EI-MS 分支，混合检索 R@1 +9.1 pp (R@10 62.6%)", noteEn: "Closes GC-EI-MS gap; Hybrid retrieval +9.1 pp R@1 (R@10 62.6%)", hi: false },
    { id: 44, cat: "ms", branchZh: "串联质谱", branchEn: "MS/MS", nameZh: "MS/MS 分子指纹与子结构预测", nameEn: "MS/MS Fingerprint & MACCS Substructure", data: "MassSpecGym Official Split (te=2,995)", base: "Ridge AUROC 0.622 / Mass-Filt 24.8%", res: "AUROC 0.705 / Mass-Filt R@1 35.6%", noteZh: "6.34M 神经指纹编码器，±0.5 Da 候选 R@5 81.6% (显著)", noteEn: "6.34M neural encoder; ±0.5 Da candidate R@5 81.6% (sig.)", hi: false },
    { id: 45, cat: "ms", branchZh: "质谱生成", branchEn: "MS/MS Gen", nameZh: "MS/MS 从头结构生成 (Peak-Transformer)", nameEn: "MS/MS De Novo Structure Generation", data: "MassSpecGym Official Split (te=300)", base: "Spectral k-NN Tan@1 0.1232", res: "Tan@1 0.1457 [0.138, 0.154] (Valid 91.7%)", noteZh: "7.56M 模型显著提升 +18.3% Tanimoto (Best-5 0.193)，诚实报告 0% 精确匹配上限", noteEn: "7.56M Peak-Transformer +18.3% Tanimoto (sig.); candid 0.0% zero-overlap IK14", hi: false },
    { id: 46, cat: "ms", branchZh: "跨仪器迁移", branchEn: "Cross-Instr.", nameZh: "跨质谱仪 Orbitrap ↔ QTOF 迁移", nameEn: "Cross-Instrument MS/MS (Orbitrap ↔ QTOF)", data: "MassSpecGym Matched Pairs (te=1,373)", base: "Zero-Transfer Cos 0.6286", res: "QTOF→Orb 0.661 Lin / 0.640 NN", noteZh: "揭示分辨率不对称物理规律：QTOF→Orb 显著 +0.011，Orb→QTOF 持平", noteEn: "Asymmetric resolution physics: QTOF→Orb sig. +0.011 vs flat Orb→QTOF", hi: false },
    { id: 47, cat: "multi", branchZh: "多谱联解 (核心)", branchEn: "Multimodal", nameZh: "¹H + ¹³C + 精确 m/z 端到端联合解析", nameEn: "Multi-Spectrum Joint Formula & Structure Elucidation", data: "WanJuan Paired ¹H+¹³C+m/z (G=1,024)", base: "分子式 25.0% / ¹H+¹³C 60.25%", res: "分子式 33.2% / 结构 Top-1 79.69% [77.1, 82.0]", noteZh: "核心突破：较核磁单谱 +19.44 pp、较 m/z +33.60 pp，Top-5 91.0%，MRR 0.851", noteEn: "Headline: +19.44 pp vs NMR-only, +33.60 pp vs m/z, Top-5 91.0%, MRR 0.851", hi: true },
    { id: 48, cat: "multi", branchZh: "实验红外", branchEn: "Exp. IR", nameZh: "实验专利 IR 正向预测与逆向检索", nameEn: "Experimental Patent IR Forward & Retrieval", data: "WanJuan Qualified IR (tr=22.7k / te=4,302)", base: "Ridge Cos 0.749 / Fwd-Sim R@1 9.57%", res: "Cos 0.771 [0.767, 0.775] / R@1 16.8%", noteZh: "首个实验振动光谱逆向检索基准：R@10 50.8%，Peak CPE 128.6 cm⁻¹", noteEn: "First experimental vibrational inverse benchmark: R@10 50.8%, CPE 128.6 cm⁻¹", hi: true },
    { id: 49, cat: "multi", branchZh: "实验拉曼", branchEn: "Exp. Raman", nameZh: "实验专利 Raman 稀疏探索基准", nameEn: "Experimental Patent Raman Pilot", data: "WanJuan Patent Raman (tr=27 / te=8)", base: "Mean 0.591 / Ridge Cos 0.684", res: "Cos 0.635 [0.46, 0.80] / R@5 87.5%", noteZh: "透明呈现专利库极稀疏实验拉曼 (N=35) 基准边界", noteEn: "Transparent ultra-sparse experimental Raman pilot (N=35 total)", hi: false },
    { id: 50, cat: "other", branchZh: "电子光谱", branchEn: "UV-Vis", nameZh: "UV-Vis 吸收光谱 (QM9S 与实测 λmax)", nameEn: "UV-Vis Absorption (Bit-Exact QM9S & Exp. λmax)", data: "Bit-exact qm9s_csv / WanJuan (1,227)", base: "错位版 R@1 0.10% / LGB 48.17 nm", res: "2k R@1 1.61% (16×) / λmax 44.54 nm", noteZh: "数据取证：定位上游 uv_boraden.csv 行错位缺陷，修复后检索暴涨 16×", noteEn: "Forensics: exposed upstream uv_boraden.csv row shift; bit-exact fix 16× R@1", hi: true },
    { id: 51, cat: "other", branchZh: "3D 弛豫闭环", branchEn: "3D Physics", nameZh: "3D 构象 NOE & T₁ 正向预测与 NNLS 闭环", nameEn: "3D Conformer NOE & T₁ Forward + NNLS Closure", data: "3D ETKDG Conformers (N=1,200, te=168)", base: "T₁ Mean 0.217 / 2D NOE AUROC 0.842", res: "T₁ 0.064 (−70.7%) / NOE AUROC 0.874", noteZh: "打通 正向 T₁ → 含噪衰减 → Tikhonov-NNLS 反演 物理闭环 (SNR50 MAE 0.0040)", noteEn: "Closes Fwd T₁ → Noisy Decay → NNLS Inv round-trip at SNR=50 MAE 0.0040", hi: false },
    { id: 52, cat: "other", branchZh: "色谱保留", branchEn: "HPLC RT", nameZh: "实验 HPLC 色谱保留时间预测", nameEn: "Experimental HPLC Retention Time (RT)", data: "WanJuan HPLC (tr=18.7k / te=3,540)", base: "Median 3.54 / LGB 1.850 min", res: "Hybrid 1.723 [1.63, 1.83] min (ρ=0.838)", noteZh: "误差较中位数下降 −51.4%，MedAE 0.770 min，显著优于 Ridge", noteEn: "−51.4% vs Median, MedAE 0.770 min, Spearman ρ=0.838 (sig. vs Ridge)", hi: false },
    { id: 53, cat: "nmr", branchZh: "重原子核磁", branchEn: "Heavy NMR", nameZh: "有机金属 ¹⁹⁵Pt 化学位移前向预测", nameEn: "Organometallic ¹⁹⁵Pt NMR Forward", data: "Exp. ¹⁹⁵Pt (5-fold Murcko CV, N=131)", base: "Median 1,235.5 / CoordEnv 604.3 ppm", res: "Hybrid 725.0 [559, 905] ppm (R²=0.465)", noteZh: "显著优于中位数 (−510.5 ppm)；配位层特征精准捕捉重金属化学环境", noteEn: "Sig. vs Median (−510.5 ppm); ligand coordination sphere dominates shifts", hi: false },
    { id: 54, cat: "nmr", branchZh: "重原子核磁", branchEn: "Heavy NMR", nameZh: "有机金属 ¹¹⁹Sn 化学位移前向预测", nameEn: "Organometallic ¹¹⁹Sn NMR Forward", data: "Exp. ¹¹⁹Sn (5-fold Murcko CV, N=137)", base: "Median 115.6 / CoordEnv 67.4 ppm", res: "Hybrid 65.74 [53.5, 79.5] ppm (R²=0.583)", noteZh: "误差下降 −43.2%，显著优于基线 (Δ=−49.9 ppm)", noteEn: "−43.2% vs Median (sig. Δ=−49.9 ppm)", hi: false },
    { id: 55, cat: "nmr", branchZh: "重原子/氧谱", branchEn: "Heavy NMR", nameZh: "⁷⁷Se 与四极核 ¹⁷O 化学位移预测", nameEn: "Heavy ⁷⁷Se & Quadrupolar ¹⁷O NMR Forward", data: "Exp. ⁷⁷Se (124) / nmrshiftdb2 ¹⁷O (114)", base: "Med 232.3 / 115.8 ppm", res: "⁷⁷Se 132.9 [109, 160] / ¹⁷O 108.0 ppm", noteZh: "⁷⁷Se 误差 −42.8% 且显著胜出双基线；¹⁷O 诚实记录 N=114 样本边界", noteEn: "⁷⁷Se −42.8% sig. vs both; ¹⁷O candid small-N boundary (N=114)", hi: false },
    { id: 56, cat: "other", branchZh: "原始信号处理", branchEn: "Raw Signal", nameZh: "原始含噪谱图去噪、基线校正与寻峰", nameEn: "Raw Spectral Denoising, Baseline & Peak Picking", data: "Noisy ¹H NMR (N=300 × 3 SNRs, 164k UNet)", base: "AsLS+SavGol SNR10 F1 0.392 (CPE 0.723)", res: "SignalNet SNR10 F1 0.908 (CPE 0.145)", noteZh: "打破清洁峰表假设：低信噪比 F1 提升 2.32×、CPE 暴降 −79.9% (全档显著)", noteEn: "2.32× F1 & −79.9% CPE at SNR=10 (SNR=50 F1 0.981; all tiers sig.)", hi: true },
  ];

  const SCALING_MODELS = [
    { model: "MindSpec MCP (56 Tasks)", scale: "Engine", h1: "0.305 [0.26, 0.37]", dft13c: "5.59 [5.02, 6.18]", het: "5.02 [2.09, 8.23]", raw: "—", adapt: "1.0–6.0 ms warm", ans: "Physical Grounding", roleZh: "物理与神经符号专用引擎", roleEn: "Specialized neuro-symbolic backend", hi: true },
    { model: "Qwen3-32B (tp=2, v1.1)", scale: "32B Dense", h1: "0.767 [0.68, 0.87]", dft13c: "13.45 [10.6, 16.5]", het: "21.52 [14.1, 31.6]", raw: "98.4% [96.4, 99.3]", adapt: "98.4% [96.4, 99.3]", ans: "97.5% (97.5 / 99.4)", roleZh: "路由达上限，但直测谱学仍落后 2.4–4.3×", roleEn: "Solves routing, yet 2.4–4.3× worse on spectra", hi: true },
    { model: "Qwen3-14B", scale: "14B Dense", h1: "0.770 [0.68, 0.87]", dft13c: "14.22 [10.3, 19.1]", het: "23.30 [18.4, 30.2]", raw: "90.6% [86.9, 93.4]", adapt: "99.4% [97.8, 99.8]", ans: "98.1% (98.8 / 100)", roleZh: "Harness 甜区 (+8.8 pp)，14B 追平 32B", roleEn: "Harness sweet spot (+8.8 pp), matches 32B", hi: true },
    { model: "Qwen3-8B (v1.1)", scale: "8B Dense", h1: "1.098 [0.88, 1.34]", dft13c: "16.32 [12.7, 20.3]", het: "26.28 [24.8, 28.0]", raw: "78.1% [73.3, 82.3]", adapt: "91.9% [88.4, 94.4]", ans: "90.6% (86.2 / 97.5)", roleZh: "Harness 甜区最大增幅 (+13.8 pp 显著)", roleEn: "Largest harness lift (+13.8 pp, non-ov. CI)", hi: true },
    { model: "Qwen2.5-7B-Instruct", scale: "7B Dense", h1: "0.966 [0.89, 1.06]", dft13c: "16.64 [12.5, 21.1]", het: "26.95 [12.7, 44.1]", raw: "80.0% [75.3, 84.0]", adapt: "83.1% [78.6, 86.8]*", ans: "81.9% (80.6 / 85.6)", roleZh: "Adaptive S1-Lock (<8B) 从 63.4% 救回 +19.7 pp", roleEn: "Adaptive S1-Lock (<8B) recovers 63.4%→83.1%", hi: false },
    { model: "Qwen3-4B-Instruct", scale: "4B Dense", h1: "—", dft13c: "—", het: "—", raw: "41.9% [36.6, 47.4]", adapt: "41.9% [36.6, 47.4]*", ans: "41.9% (W8 97.5%)", roleZh: "4B 容量边界；S1-Lock 消除负向干扰", roleEn: "4B ceiling; S1-Lock removes regression", hi: false },
    { model: "DS-R1-Distill-Qwen-7B (v1.1)", scale: "7B Reason", h1: "0.965 [0.88, 1.06]", dft13c: "20.21 [12.5, 31.5]", het: "26.10 [18.5, 33.4]", raw: "11.9% [8.8, 15.9]", adapt: "11.2% [8.2, 15.2]", ans: "0/280 W1–W7 calls", roleZh: "独立复现：推理蒸馏抹除结构化工具语法", roleEn: "Replicated: reasoning distill erases MCP syntax", hi: false },
    { model: "DS-R1-Qwen3-8B", scale: "8B Reason", h1: "1.084 [0.96, 1.24]", dft13c: "16.90 [12.3, 22.8]", het: "27.38 [22.7, 32.5]", raw: "11.2% [8.2, 15.2]", adapt: "10.9% [8.0, 14.8]", ans: "0/280 W1–W7 calls", roleZh: "仅通过 W8 零工具护栏；S1 锁无回退", roleEn: "0/280 tool calls; S1 lock prevents regression", hi: false },
    { model: "ChemDFM-v2.0-14B", scale: "14B Chem-SFT", h1: "0.844 [0.77, 0.92]", dft13c: "12.52 [8.50, 17.7]", het: "33.26 [17.3, 51.0]", raw: "7.5% [5.1, 10.9]", adapt: "11.2% [8.2, 15.2]", ans: "0/280 W1–W7 calls", roleZh: "窄化学 SFT 抹除 MCP 函数调用能力", roleEn: "Narrow domain SFT erases tool calling", hi: false },
    { model: "Chem-R-8B", scale: "8B Chem-Reas", h1: "1.174 [1.00, 1.37]", dft13c: "40.45 [23.4, 63.2]", het: "34.26 [22.2, 48.0]", raw: "6.9% [4.6, 10.2]", adapt: "8.4% [5.9, 12.0]", ans: "0/280 W1–W7 calls", roleZh: "窄化学推理 0 工具调用；S1 提升 W8 护栏", roleEn: "0/280 tool calls; S1 lifts W8 guardrails", hi: false },
  ];

  const FIGURES_V11 = [
    { src: "assets/v7/fig1_framework.png", zhT: "图 1 · L0–L5 56 任务全谱学架构蓝图", enT: "Fig. 1 · L0–L5 56-Task System Blueprint", zhS: "34.29M 六门治理 → 56 活跃任务 → 1–6 ms 热池与双阶段 Harness", enS: "34.29M six-gate curation → 56 active tasks → warm pools & adaptive harness" },
    { src: "assets/v7/fig2_data_and_task_landscape.png", zhT: "图 2 · 数据漏斗、化学空间与 56 任务双射", enT: "Fig. 2 · Data Funnel & Exact 56-Task Bijection", zhS: "功能 (20+16+6+14) ↔ 模态 (25+8+11+5+7) 严格一一对应", enS: "Exact bijection: Function (20+16+6+14) ↔ Modality (25+8+11+5+7)" },
    { src: "assets/v7/fig8_v7_full_spectrum_expansion.png", zhT: "图 3 · v1.1.0 18 项全谱学扩展 (#39–#56)", enT: "Fig. 3 · v1.1.0 18-Task Expansion (#39–#56)", zhS: "#47 多谱联解 79.7% · #56 原始信号 2.32× · #39/#50a 数据取证", enS: "#47 Elucidation 79.7% · #56 SignalNet 2.32× · #39/#50a Forensics" },
    { src: "assets/v7/fig7_agent_and_unseen_results.png", zhT: "图 4 · 4B–32B 双重缩放律与 Pure-DFT 对照", enT: "Fig. 4 · 4B–32B Dual Scaling Law & Pure-DFT Audit", zhS: "32B 路由饱和 (98.4%) 但直测仍落后 2.4–4.3× · 8B–14B Harness 甜区", enS: "32B solves routing (98.4%) yet plateaus 2.4–4.3× behind specialized engines" },
  ];

  let activeTab = "tasks";
  let activeFilter = "all";

  function isZh() {
    return (document.documentElement.lang || "").toLowerCase().startsWith("zh");
  }

  function render() {
    const mount = document.getElementById("ms-v11-mount");
    if (!mount) return;
    const zh = isZh();

    const kpis = [
      { v: "56", t: zh ? "活跃全谱学任务 (v1.1.0)" : "Active Tasks (v1.1.0)", s: zh ? "25 NMR · 8 MS · 11 振动 · 5 多模态 · 7 光学/物化/色谱/信号" : "25 NMR · 8 MS · 11 Vib · 5 Multi · 7 Elec/Phys/Chrom/Sig" },
      { v: "79.69%", t: zh ? "多谱联合结构解析 Top-1" : "Multi-Spectrum Elucidation Top-1", s: zh ? "Task #47 (¹H+¹³C+m/z) · 较核磁单谱 +19.4 pp · Top-5 91.0%" : "Task #47 (¹H+¹³C+m/z) · +19.4 pp vs NMR · Top-5 91.0%" },
      { v: "99.4%", t: zh ? "14B 双语智能体路由准确率" : "14B Bilingual Agent Routing", s: zh ? "Qwen3-8B +13.8 pp · 32B 98.4% 饱和 · Stage-1 零工具锁" : "Qwen3-8B +13.8 pp · 32B 98.4% saturation · S1 zero-tool lock" },
      { v: "0.934", t: zh ? "CPE 谱-结构验证 AUROC" : "CPE Verification AUROC", s: zh ? "较朴素 MAE +0.138 · 等覆盖配对 MAE 降低 32.5%" : "+0.138 over naive MAE · −32.5% equal-coverage paired MAE" },
      { v: "0.844", t: zh ? "实验 NIST IR 域校准余弦" : "Exp. NIST IR Domain Cosine", s: zh ? "9.5× 检索增益 (47.3% R@1) · 专利实验 IR R@10 50.8%" : "9.5× retrieval lift (47.3% R@1) · Patent IR R@10 50.8%" },
      { v: "0.908", t: zh ? "低信噪比原始信号寻峰 F1" : "Low-SNR Raw Peak-Picking F1", s: zh ? "SignalNet (SNR=10) · 2.32× AsLS · 峰位 CPE −79.9%" : "SignalNet (SNR=10) · 2.32× AsLS · Peak CPE −79.9%" },
    ];

    const filters = [
      { id: "all", lbl: zh ? "全部新增 (18)" : "All New (18)" },
      { id: "nmr", lbl: zh ? "1D/2D/重原子 NMR (7)" : "1D/2D/Heavy NMR (7)" },
      { id: "ms", lbl: zh ? "EI-MS / MS/MS (4)" : "EI-MS / MS/MS (4)" },
      { id: "multi", lbl: zh ? "多谱联解 & 实验振动 (3)" : "Multi & Exp. Vib (3)" },
      { id: "other", lbl: zh ? "UV-Vis / 3D / HPLC / 信号 (4)" : "UV-Vis / 3D / HPLC / Signal (4)" },
    ];

    const filtered = TASKS_V11.filter((t) => activeFilter === "all" || t.cat === activeFilter);

    const kpiHtml = kpis
      .map(
        (k) =>
          `<div class="ms-v11-kpi"><strong>${k.v}</strong><span>${k.t}</span><small>${k.s}</small></div>`,
      )
      .join("");

    const figHtml = FIGURES_V11.map(
      (f) => `
      <a class="ms-v11-fig" href="${f.src}" data-figure data-guide="assets/v7/MindSpec_TechReport_v1.1.pdf">
        <div class="ms-v11-fig-img"><img src="${f.src}" alt="${zh ? f.zhT : f.enT}" loading="lazy"></div>
        <div class="ms-v11-fig-cap"><strong>${zh ? f.zhT : f.enT}</strong><span>${zh ? f.zhS : f.enS}</span></div>
      </a>`,
    ).join("");

    let tableHtml = "";
    if (activeTab === "tasks") {
      const fBtns = filters
        .map(
          (f) =>
            `<button type="button" class="ms-v11-pill${activeFilter === f.id ? " is-active" : ""}" data-v11-filter="${f.id}">${f.lbl}</button>`,
        )
        .join("");
      const rows = filtered
        .map(
          (r) => `
        <tr class="${r.hi ? "is-hi" : ""}">
          <td><b>#${r.id}</b></td>
          <td><span class="ms-v11-tag">${zh ? r.branchZh : r.branchEn}</span></td>
          <td><strong>${zh ? r.nameZh : r.nameEn}</strong><div class="ms-v11-sub">${r.data}</div></td>
          <td>${r.base}</td>
          <td class="ms-v11-res">${r.res}</td>
          <td>${zh ? r.noteZh : r.noteEn}</td>
        </tr>`,
        )
        .join("");

      tableHtml = `
        <div class="ms-v11-filters">${fBtns}</div>
        <div class="ms-v11-table-wrap">
          <table class="ms-v11-table">
            <thead>
              <tr>
                <th>#</th>
                <th>${zh ? "分支" : "Branch"}</th>
                <th>${zh ? "任务名称与零泄漏公开数据集" : "Task & 0%-Overlap Public Corpus"}</th>
                <th>${zh ? "强基线" : "Strong Baseline"}</th>
                <th>${zh ? "MindSpec 主结果 [95% CI]" : "MindSpec Primary [95% CI]"}</th>
                <th>${zh ? "核心科学发现" : "Key Scientific Finding"}</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>`;
    } else {
      const rows = SCALING_MODELS.map(
        (m) => `
        <tr class="${m.hi ? "is-hi" : ""}">
          <td><strong>${m.model}</strong><div class="ms-v11-sub">${m.scale}</div></td>
          <td>${m.h1}</td>
          <td>${m.dft13c}</td>
          <td>${m.het}</td>
          <td>${m.raw}</td>
          <td class="ms-v11-res">${m.adapt}</td>
          <td>${m.ans}</td>
          <td>${zh ? m.roleZh : m.roleEn}</td>
        </tr>`,
      ).join("");
      tableHtml = `
        <p class="ms-v11-note">${
          zh
            ? "在昇腾 910B2 (vLLM-Ascend, T=0.0) 上跨 4B–32B 开源大模型评测：扩大参数至 32B 可原生解决双语 MCP 工具调度（98.4%），但在非记忆 Unseen-122 / Pure-DFT-40 谱学预测上仍落后 MindSpec 专用引擎 2.4–4.3×；而窄化学 SFT 与蒸馏推理模型在 W1–W7 工具任务上完全坍塌（0/280）。* 表示 <8B 模型启用 Adaptive S1-Lock。"
            : "Evaluated on Huawei Ascend 910B2 (vLLM-Ascend, T=0.0) across 4B–32B open backbones: scaling to 32B solves bilingual MCP routing (98.4%) yet plateaus 2.4–4.3× worse than MindSpec on Unseen-122 / Pure-DFT-40 shifts, while domain-SFT & distilled reasoning models emit 0/280 valid W1–W7 tool calls. * denotes Adaptive S1-Lock (<8B)."
        }</p>
        <div class="ms-v11-table-wrap">
          <table class="ms-v11-table">
            <thead>
              <tr>
                <th>${zh ? "模型 / 系统" : "Model / System"}</th>
                <th>${zh ? "¹H Held (60) CPE" : "¹H Held (60) CPE"}</th>
                <th>${zh ? "Pure-DFT ¹³C (15)" : "Pure-DFT ¹³C (15)"}</th>
                <th>${zh ? "异核 (12) CPE" : "Het. (12) CPE"}</th>
                <th>${zh ? "AB320 Raw 路由" : "AB320 Raw Route"}</th>
                <th>${zh ? "AB320 Harness" : "AB320 Adaptive"}</th>
                <th>${zh ? "最终回答 / EN·ZH" : "Ans. / EN·ZH"}</th>
                <th>${zh ? "缩放机制结论" : "Scaling Regime"}</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>`;
    }

    mount.innerHTML = `
      <div class="ms-v11-head">
        <div>
          <span class="ms-section-eyebrow">MINDSPEC v1.1.0 · ${zh ? "56 项全谱学基准与 4B–32B 双重缩放律" : "56-TASK FULL-SPECTRUM BENCHMARK & 4B–32B DUAL SCALING"}</span>
          <h2>${zh ? "全谱学基准矩阵与前沿大模型缩放实证" : "Full-Spectrum Benchmark Suite & Dual Scaling Law"}</h2>
        </div>
        <div class="ms-v11-head-actions">
          <a class="ms-btn-primary" href="assets/v7/MindSpec_TechReport_v1.1.pdf" target="_blank" rel="noopener">${zh ? "下载 v1.1.0 技术报告 PDF ↓" : "Download v1.1.0 Tech Report PDF ↓"}</a>
          <a class="ms-btn-outline" href="docs/benchmarks.html">${zh ? "完整指标文档 ↗" : "Full Benchmarks ↗"}</a>
        </div>
      </div>
      <div class="ms-v11-kpis">${kpiHtml}</div>
      <div class="ms-v11-tabs" role="tablist">
        <button type="button" role="tab" aria-selected="${activeTab === "tasks"}" class="ms-v11-tab${activeTab === "tasks" ? " is-active" : ""}" data-v11-tab="tasks">${zh ? "v1.1.0 新增 18 项全谱学任务 (#39–#56)" : "v1.1.0 18 New Tasks (#39–#56)"}</button>
        <button type="button" role="tab" aria-selected="${activeTab === "scaling"}" class="ms-v11-tab${activeTab === "scaling" ? " is-active" : ""}" data-v11-tab="scaling">${zh ? "4B–32B 双重缩放律 (AgentBench-320 × Pure-DFT-40)" : "4B–32B Dual Scaling Law (AB320 × Pure-DFT-40)"}</button>
      </div>
      ${tableHtml}
      <div class="ms-v11-figs-head">
        <h3>${zh ? "v1.1.0 高清矢量论文主图（点击大图查看）" : "v1.1.0 Publication-Grade Figures (Click to Zoom)"}</h3>
        <span>${zh ? "100% 公开数据集 · 0% Murcko 骨架泄漏 · 95% Bootstrap / Wilson 置信区间" : "100% Public Corpora · 0% Murcko Leakage · 95% Bootstrap / Wilson CIs"}</span>
      </div>
      <div class="ms-v11-figs">${figHtml}</div>
    `;

    mount.querySelectorAll("[data-v11-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.v11Tab;
        render();
      });
    });
    mount.querySelectorAll("[data-v11-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.v11Filter;
        render();
      });
    });
    // Wire click-to-zoom into existing #figure-dialog
    const dlg = document.getElementById("figure-dialog");
    if (dlg) {
      mount.querySelectorAll("a[data-figure]").forEach((a) => {
        a.addEventListener("click", (e) => {
          e.preventDefault();
          const img = dlg.querySelector("img");
          const guide = dlg.querySelector(".figure-guide");
          if (img) {
            img.src = a.getAttribute("href");
            img.alt = a.querySelector("img")?.alt || "MindSpec v1.1.0 Figure";
          }
          if (guide) {
            guide.href = a.dataset.guide || "assets/v7/MindSpec_TechReport_v1.1.pdf";
            guide.textContent = isZh() ? "打开技术报告 PDF ↗" : "Open Technical Report PDF ↗";
          }
          if (typeof dlg.showModal === "function") dlg.showModal();
        });
      });
    }
  }

  function init() {
    render();
    document.addEventListener("oms:language", render);
    new MutationObserver(render).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
