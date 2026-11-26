/* 小清肾宝 CcskPal · 儿童肾透明细胞肉瘤演示数据（罕见病 #14 · 虚构合成示例）
 * 0 患儿/家长访谈 · 0 临床审核；与 lib/db.mjs SQLite 种子完全同源。
 */
;(function (global) {
  'use strict'

  var TODAY = '2026-11-27'

  var METRIC_GROUPS = [
    { key: 'tumor_bed_molecular', title: '1. 肾床/转移灶影像与分子负荷' },
    { key: 'bone_brain_defense', title: '2. 骨骼与脑实质转移防线' },
    { key: 'solitary_kidney_gfr', title: '3. 孤立肾小球滤过功能' },
    { key: 'tubular_proteinuria', title: '4. 环磷酰胺/异环磷酰胺肾小管与蛋白尿监测' },
    { key: 'solitary_kidney_bp', title: '5. 孤立肾代偿肥大与血压监控' },
    { key: 'dox_cardiac_guard', title: '6. 多柔比星心脏远期毒性防线' },
    { key: 'hematology_tolerance', title: '7. 血液学与强化化疗耐受' },
    { key: 'vcr_rt_neuro', title: '8. 长春新碱周围神经与放疗毒性' },
    { key: 'growth_spine_qol', title: '9. 儿童体格生长与脊柱对称性' }
  ]

  var METRIC_DEFS = [
    { key: 'TUMOR_BED_DIAM', title: '术区肾床/靶病灶最大长径', shortTitle: '肾床长径', category: 'tumor_bed_molecular', unit: 'mm', decimals: 1, chartMode: 'curve', changeMode: 'pct', color: '#1e5a8a', ctcaeTerm: null, refText: 'R0 根治性肾切除术后目标持续 0.0 mm；出现 ≥5–10 mm 新发强化软组织结节须高度警惕局部复发', note: '腹盆增强 MRI / 高频超声测量术区肾床' },
    { key: 'BCOR_CTDNA_VAF', title: '血浆 BCOR-ITD / YWHAE ctDNA VAF', shortTitle: 'BCOR ctDNA', category: 'tumor_bed_molecular', unit: '%', decimals: 2, chartMode: 'curve', changeMode: 'pct', color: '#00a3c4', ctcaeTerm: null, refText: '术后与强化化疗 2 周期内目标清零（<0.01%）；随访期由阴转阳可提前预警脑/骨微复发', note: '高敏 ddPCR / 靶向 NGS 液体活检' },
    { key: 'BONE_BRAIN_MET_GRADE', title: '骨骼与脑实质转移影像综合分级', shortTitle: '骨/脑转移分级', category: 'bone_brain_defense', unit: '级', decimals: 0, chartMode: 'dots', discrete: true, changeMode: 'abs', color: '#6b4c9a', ctcaeTerm: null, refText: '0=骨显像/WB-MRI与头颅增强MRI双阴性 · 1=陈旧硬化修复斑 · 2=寡转移缓解中 · 3=活动性溶骨或脑实质强化灶（离散散点）', note: '全身骨显像/WB-MRI + 头颅增强 MRI 联合防线' },
    { key: 'SERUM_ALP', title: '血清碱性磷酸酶（ALP）', shortTitle: '血清 ALP', category: 'bone_brain_defense', unit: 'U/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#dd6b20', ctcaeTerm: null, refText: '1–12 岁儿童生理生长期参考 140–420 U/L；异常暴增需结合 GGT 鉴别溶骨/成骨转移', note: '配合骨骼影像评估骨转换活跃度' },
    { key: 'SERUM_CREATININE', title: '血清肌酐（酶法）', shortTitle: '血肌酐 SCr', category: 'solitary_kidney_gfr', unit: 'μmol/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#2b6cb0', ctcaeTerm: '急性肾损伤', refText: '幼儿参考 18–45 μmol/L，学龄儿童 25–60 μmol/L；单侧肾切除后严禁 NSAIDs 药物', note: '孤立肾滤过功能基础指标' },
    { key: 'EGFR_SCHWARTZ', title: '儿童改良 Schwartz 估算肾小球滤过率', shortTitle: 'Schwartz eGFR', category: 'solitary_kidney_gfr', unit: 'mL/min/1.73m²', decimals: 1, chartMode: 'curve', changeMode: 'pct', color: '#2f855a', ctcaeTerm: null, refText: '孤立肾理想值 ≥90 mL/min/1.73m²；60–89 严禁肾毒性药物；<60 入 CKD G3 须调量', note: '公式 36.5 × 身高(cm) / 血肌酐(μmol/L)' },
    { key: 'CYSTATIN_C', title: '血清胱抑素 C（Cystatin C）', shortTitle: '胱抑素 C', category: 'solitary_kidney_gfr', unit: 'mg/L', decimals: 2, chartMode: 'curve', changeMode: 'abs', color: '#2c7a7b', ctcaeTerm: null, refText: '儿童参考 0.55–1.05 mg/L；不受化疗期间肌肉减少影响，精准纠偏肌酐假性偏低', note: '孤立肾 GFR 精准校正指标' },
    { key: 'UACR_LEVEL', title: '晨尿白蛋白/肌酐比值（UACR）', shortTitle: '晨尿 UACR', category: 'tubular_proteinuria', unit: 'mg/g', decimals: 1, chartMode: 'curve', changeMode: 'pct', color: '#b7791f', ctcaeTerm: '蛋白尿', refText: '正常 <30 mg/g；≥30 为孤立肾高滤过微量白蛋白尿早期预警，持续升高需小儿肾内科护肾', note: '清晨第一次尿送检，避免剧烈运动后留尿' },
    { key: 'SERUM_PHOSPHORUS', title: '血清无机磷（近端肾小管重吸收）', shortTitle: '血磷 Phos', category: 'tubular_proteinuria', unit: 'mmol/L', decimals: 2, chartMode: 'curve', changeMode: 'abs', color: '#c05621', ctcaeTerm: '低磷血症', refText: '儿童参考 1.20–2.10 mmol/L；异环磷酰胺/卡铂损伤近端肾小管致失磷 <1.0 警惕 Fanconi 综合征', note: '异环磷酰胺 ICE 周期重点防线' },
    { key: 'HEMATURIA_GRADE', title: 'CTCAE v5.0 出血性膀胱炎与血尿分级', shortTitle: '血尿分级', category: 'tubular_proteinuria', unit: '级', decimals: 0, chartMode: 'dots', discrete: true, changeMode: 'abs', color: '#e53e3e', ctcaeTerm: '出血性膀胱炎', refText: '0=无血尿 · 1=无症状镜下血尿 · 2=肉眼血尿伴尿痛 · 3=血凝块梗阻/需冲洗（离散散点）', note: 'CTX/IFO 全程配伍美司钠+大水化' },
    { key: 'CONTRA_KIDNEY_LEN', title: '对侧健存孤立肾超声长径', shortTitle: '孤立肾长径', category: 'solitary_kidney_bp', unit: 'mm', decimals: 1, chartMode: 'curve', changeMode: 'pct', color: '#38a169', ctcaeTerm: null, refText: '术后 3–12 月呈良性代偿肥大（3岁约 70–78 mm、5岁约 78–88 mm）；确保未受放疗散射损伤', note: '每 3–6 个月超声测量健肾长径与皮髓质' },
    { key: 'SBP_PERCENTILE', title: '同龄同身高收缩压百分位数（SBP %ile）', shortTitle: '收缩压百分位', category: 'solitary_kidney_bp', unit: 'P%', decimals: 0, chartMode: 'curve', changeMode: 'abs', color: '#d53f8c', ctcaeTerm: '高血压', refText: '正常 <90 P%；90–94 P% 血压偏高；≥95 P% 确诊儿童肾性高血压，孤立肾终身控盐', note: '合适儿童袖带静息测量右上肢血压' },
    { key: 'ECHO_LVEF', title: '超声心动图左室射血分数（LVEF）', shortTitle: '心功能 LVEF', category: 'dox_cardiac_guard', unit: '%', decimals: 0, chartMode: 'curve', changeMode: 'abs', color: '#1e5a8a', ctcaeTerm: '射血分数降低', refText: '正常 ≥55%–60%；<50% 或较基线下降 ≥10% 暂停多柔比星；推荐联用右雷佐生（10:1）', note: 'Regimen I 累积 225 mg/m²，SIOP 达 250 mg/m²' },
    { key: 'ECHO_GLS', title: '左室整体纵向应变绝对值（GLS）', shortTitle: '心肌应变 GLS', category: 'dox_cardiac_guard', unit: '%', decimals: 1, chartMode: 'curve', changeMode: 'abs', color: '#319795', ctcaeTerm: null, refText: '正常 ≥18.0%–20.0%；较基线相对下降 >15% 提示亚临床心肌损伤，早于 LVEF 改变', note: '二维斑点追踪超声心动图' },
    { key: 'NT_PROBNP', title: '血清 N 末端脑钠肽前体（NT-proBNP）', shortTitle: 'NT-proBNP', category: 'dox_cardiac_guard', unit: 'pg/mL', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#805ad5', ctcaeTerm: null, refText: '儿童参考 <125–160 pg/mL；联合 LVEF 与 GLS 监测蒽环类心肌负荷', note: '水化期可能一过性轻度波动' },
    { key: 'ANC', title: '中性粒细胞绝对值（ANC）', shortTitle: '中性粒 ANC', category: 'hematology_tolerance', unit: '×10⁹/L', decimals: 2, chartMode: 'curve', changeMode: 'pct', color: '#2b6cb0', ctcaeTerm: '中性粒细胞计数降低', refText: '参考 1.50–6.50 ×10⁹/L；新周期一般要求 ≥0.75–1.0；粒缺发热禁经验性联用肾毒性氨基糖苷类', note: 'G-CSF 支持 + SMZ-TMP 防 PJP' },
    { key: 'PLT', title: '血小板计数（PLT）', shortTitle: '血小板 PLT', category: 'hematology_tolerance', unit: '×10⁹/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#3182ce', ctcaeTerm: '血小板计数降低', refText: '参考 150–400 ×10⁹/L；新周期一般要求 ≥75–100', note: 'CE 与 ICE 骨髓抑制恢复监测' },
    { key: 'HB', title: '血红蛋白浓度（Hb）', shortTitle: '血红蛋白 Hb', category: 'hematology_tolerance', unit: 'g/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#667eea', ctcaeTerm: '贫血', refText: '儿童参考 110–145 g/L；侧腹部放疗期建议维持 ≥100 g/L', note: '反映造血储备与放疗氧合耐受' },
    { key: 'VCR_NEURO_GRADE', title: '长春新碱周围神经毒性 CTCAE 分级', shortTitle: 'VCR 神经毒性', category: 'vcr_rt_neuro', unit: '级', decimals: 0, chartMode: 'dots', discrete: true, changeMode: 'abs', color: '#9b2c2c', ctcaeTerm: '周围运动神经病变', refText: '0=正常 · 1=腱反射减弱/轻度便秘 · 2=足背屈无力/跨阈步态(需AFO支具) · 3=重度足下垂/肠梗阻（离散散点）', note: '严禁联用伊曲康唑/伏立康唑等三唑类抗真菌药' },
    { key: 'HEIGHT_SDS', title: '身高年龄标准差积分（Height SDS）', shortTitle: '身高 SDS', category: 'growth_spine_qol', unit: 'SD', decimals: 2, chartMode: 'curve', changeMode: 'abs', color: '#2f855a', ctcaeTerm: null, refText: '正常 -2.00 ~ +2.00 SD；侧腹 10.8 Gy 须全椎体对称照射防脊柱侧弯', note: '每 3–6 个月测量身高与脊柱对称性' },
    { key: 'BMI_SDS', title: '体重指数年龄标准差积分（BMI SDS）', shortTitle: 'BMI SDS', category: 'growth_spine_qol', unit: 'SD', decimals: 2, chartMode: 'curve', changeMode: 'abs', color: '#3182ce', ctcaeTerm: null, refText: '正常 -2.00 ~ +2.00 SD；追踪化疗期营养支持与结疗后体重追赶', note: '营养支持与体格发育评估' },
    { key: 'LANSKY_SCORE', title: 'Lansky 儿童游戏体能评分', shortTitle: 'Lansky 评分', category: 'growth_spine_qol', unit: '分', decimals: 0, chartMode: 'curve', changeMode: 'abs', color: '#2c7a7b', ctcaeTerm: null, refText: '90–100 分可正常入园/上学；孤立肾鼓励游泳等非接触有氧运动，禁腰腹重击对抗', note: '儿童日常活动与返园康复评分' }
  ]

  var TRIAL_SAMPLES = [
    {
      recordId: 'CTGOV:NCT00335556',
      nctId: 'NCT00335556',
      title: '儿童高危肾脏肿瘤（含 I–IV 期肾透明细胞肉瘤 CCSK）采用 Regimen I 强化化疗与分期适应性放疗的国际多中心临床研究（COG AREN0321）',
      fullTitle: 'Treatment of High-Risk Renal Tumors, Including Clear Cell Sarcoma of the Kidney (CCSK), Diffuse Anaplastic Wilms Tumor, and Malignant Rhabdoid Tumor (AREN0321)',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'COMPLETED',
      phases: ['PHASE2'],
      conditions: ['Clear Cell Sarcoma of the Kidney (CCSK)', 'Pediatric High-Risk Renal Tumors', 'Stage I-IV CCSK'],
      interventions: ['Regimen I Chemotherapy (Vincristine, Doxorubicin, Cyclophosphamide, Etoposide)', 'Stage-Adapted Flank RT (10.8 Gy; Omitted in Confirmed N0 Stage I)'],
      countries: ['United States', 'Canada', 'Australia'],
      hasChinaSite: false,
      healthyVolunteers: false,
      isCcskSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT00335556',
      statusNote: 'COMPLETED（登记状态，未核实）',
      snapshotDate: TODAY
    },
    {
      recordId: 'CTGOV:NCT05382195',
      nctId: 'NCT05382195',
      title: '中国儿童肾透明细胞肉瘤（CCSK）基于 BCOR-ITD / YWHAE::NUTM2 分子分型、血浆 ctDNA 动态监测与分层放化疗的多中心前瞻性临床研究（CCCG-CCSK）',
      fullTitle: 'Multicenter Prospective Clinical Study of Molecular Subtyping (BCOR-ITD / YWHAE::NUTM2), Plasma ctDNA MRD Tracking, and Risk-Adapted Regimen I + IMRT in Chinese Children With Clear Cell Sarcoma of the Kidney',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE2', 'PHASE3'],
      conditions: ['Clear Cell Sarcoma of the Kidney', 'BCOR Exon 15 ITD', 'YWHAE-NUTM2 Fusion', 'Pediatric Renal Sarcoma'],
      interventions: ['Radical Nephrectomy (≥7 LN Sampling) + Regimen I (VDC/CE) + Dexrazoxane + Flank IMRT (10.8 Gy)', 'BCOR/YWHAE Plasma ctDNA Tracking'],
      countries: ['China'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isCcskSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT05382195',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: TODAY
    },
    {
      recordId: 'CTGOV:NCT03691571',
      nctId: 'NCT03691571',
      title: 'SIOP-RTSG 2016 UMBRELLA 国际儿童肾脏肿瘤综合分子病理诊断、术前新辅助化疗与高危肾透明细胞肉瘤（CCSK）强化方案研究',
      fullTitle: 'SIOP-RTSG 2016 UMBRELLA Integrated Clinical, Imaging, and Molecular Protocol for Pediatric Renal Tumors Including Clear Cell Sarcoma of the Kidney',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE3'],
      conditions: ['Pediatric Renal Tumors', 'Clear Cell Sarcoma of the Kidney (CCSK)', 'Metastatic Pediatric Renal Sarcoma'],
      interventions: ['Preoperative AV/AVD Chemotherapy -> Delayed Radical Nephrectomy -> Postoperative High-Risk ICE / CVD Regimen + Flank/Metastasis RT'],
      countries: ['China', 'France', 'Germany', 'United Kingdom', 'Netherlands'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isCcskSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT03691571',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: TODAY
    },
    {
      recordId: 'CTGOV:NCT05128175',
      nctId: 'NCT05128175',
      title: '安罗替尼（Anlotinib）或帕唑帕尼联合伊立替康+替莫唑胺（VIT）治疗复发或难治性 BCOR 变异儿童肉瘤及肾透明细胞肉瘤（CCSK）的 I/II 期临床研究',
      fullTitle: 'Phase I/II Study of Multi-Targeted RTK Inhibitor (Anlotinib/Pazopanib) Combined With Vincristine, Irinotecan, and Temozolomide (VIT) in Relapsed or Refractory Pediatric Clear Cell Sarcoma of the Kidney and BCOR-Rearranged/ITD Sarcomas',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE1', 'PHASE2'],
      conditions: ['Relapsed Clear Cell Sarcoma of the Kidney', 'Refractory CCSK', 'BCOR-ITD Sarcoma', 'YWHAE-NUTM2 Sarcoma'],
      interventions: ['Anlotinib / Pazopanib (PDGFRA/VEGFR Inhibitor) + Irinotecan + Temozolomide + Vincristine'],
      countries: ['China'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isCcskSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT05128175',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: TODAY
    },
    {
      recordId: 'CTGOV:NCT04195555',
      nctId: 'NCT04195555',
      title: '复发性儿童肾透明细胞肉瘤（CCSK 脑实质复发与骨转移）采用 ICE 二线诱导序贯塞替派+美法仑大剂量化疗联合自体造血干细胞移植（HDCT/ASCT）的多中心 II 期研究',
      fullTitle: 'Multicenter Phase II Study of Salvage ICE Chemotherapy Followed by Thiotepa-Based High-Dose Chemotherapy With Autologous Stem Cell Rescue (HDCT/ASCT) and Focal RT in Relapsed Clear Cell Sarcoma of the Kidney (Brain and Bone Relapse)',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE2'],
      conditions: ['Brain Relapse of Clear Cell Sarcoma of the Kidney', 'Bone Metastatic CCSK', 'Relapsed Pediatric Renal Sarcoma'],
      interventions: ['Neurosurgical Resection / SBRT + Salvage ICE (Ifosfamide, Carboplatin, Etoposide) -> Thiotepa/Melphalan HDCT + Autologous Stem Cell Transplant'],
      countries: ['China', 'Japan', 'Singapore'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isCcskSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT04195555',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: TODAY
    },
    {
      recordId: 'CTGOV:NCT05914820',
      nctId: 'NCT05914820',
      title: '单侧根治性肾切除联合多柔比星、环磷酰胺及侧腹部放疗后儿童肾透明细胞肉瘤（CCSK）幸存者孤立肾功能储备、动态血压、心脏应变（GLS）与远期脑复发监测前瞻性队列研究',
      fullTitle: 'Prospective Long-Term Survivorship Cohort of Solitary Kidney GFR/UACR, Ambulatory Blood Pressure, Myocardial Strain (GLS), Spine Symmetry, and Brain MRI Surveillance in Pediatric Clear Cell Sarcoma of the Kidney Survivors',
      studyType: '观察性（OBSERVATIONAL）',
      rawStudyType: 'OBSERVATIONAL',
      overallStatus: 'RECRUITING',
      phases: ['N/A'],
      conditions: ['Clear Cell Sarcoma of the Kidney Survivors', 'Acquired Solitary Kidney in Childhood', 'Anthracycline Cardiotoxicity', 'Late CNS Relapse Surveillance'],
      interventions: ['Observational Follow-Up (Schwartz eGFR, Cystatin C, UACR, 24h ABPM, Echo GLS, Brain MRI & Whole-Spine X-ray)'],
      countries: ['China'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isCcskSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT05914820',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: TODAY
    }
  ]

  var profiles = [
    {
      id: 'profile-a',
      name: '林沐阳（模拟档案 A · 2 岁 8 个月男童）',
      ageYears: 3,
      tag: '右肾经典型 CCSK · BCOR-ITD 96bp · COG Stage II（N0 0/9 · 肾窦血管+）',
      headline: '右肾经典型透明细胞肉瘤（BCOR-ITD 阳性）；一期右肾根治切除+9枚淋巴结阴性（0/9 N0，因肾窦静脉受累定 COG Stage II）；已完成右侧腹 10.8 Gy 全椎体对称 IMRT + Regimen I 24周，血浆 ctDNA 清零，左孤立肾代偿长径 75.0 mm（eGFR 114.8）。',
      anchorDate: '2026-03-12',
      anchorLabel: '右肾根治性切除术 + 侧腹 10.8 Gy 放疗与 Regimen I 起点',
      actionPlan: '【病历原话摘录】1）结疗后 3–5 年内每 6 个月复查一次头颅增强 MRI（警惕远期脑实质复发）及腹盆超声/全身骨监测；2）左侧健存孤立肾终身保护：退热首选对乙酰氨基酚，严禁服用布洛芬等 NSAIDs 药物，每年复查 Schwartz eGFR、胱抑素 C、晨尿 UACR 与身高校正血压；3）多柔比星累积 225 mg/m²（全程联用右雷佐生），每 1–2 年复查心脏超声 LVEF 与 GLS；4）青春期快速生长期每年拍全脊柱正侧位片随访对称性。',
      dashKeys: ['BCOR_CTDNA_VAF', 'BONE_BRAIN_MET_GRADE', 'EGFR_SCHWARTZ', 'ECHO_LVEF'],
      isDemo: true,
      pathology: {
        specimenDate: '2026-03-11',
        primarySite: '右肾髓质肿块（7.2 × 6.0 × 5.8 cm）',
        histologyText: '右肾根治切除标本：典型索细胞伴毛玻璃样空泡核与「鸡爪样」分支毛细血管网；IHC：BCOR(弥漫强+)、Cyclin D1(弥漫强+)、TLE1(+)、NGFR(+)、WT1(-)、PAX8(-)、CD34(瘤细胞-，仅内皮+)、INI1(核表达保留+)、Ki-67(35%)。',
        whoSubtypeText: 'WHO 5th：肾透明细胞肉瘤经典型（Classic Clear Cell Sarcoma of the Kidney）',
        molecularGeneticsText: 'NGS 检出 BCOR 第 15 号外显子内部串联重复（BCOR-ITD c.5210_5305dup / p.L1737_R1768dup，96 bp 框内重复）阳性；YWHAE 与 TP53 野生型；围术期血浆 ctDNA 基线 6.40%。',
        cogSiopStageText: 'COG Stage II（N0 [0/9]，R0，无术前穿刺及术中破裂；因连续肾窦切片见肾窦小静脉脉管受累 Renal sinus vascular invasion+，依法至少定为 II 期）',
        lnSinusStatusText: '系统采样右肾门及下腔静脉旁/腔主间区域淋巴结共 9 枚，病理均阴性（0/9 N0，满足 ≥7 枚质控红线）；肾窦小静脉受累（+），手术切缘阴性（R0）。',
        metBaselineText: '基线胸部螺旋 CT、全身 ⁹⁹ᵐTc-MDP 骨显像及头颅增强 MRI 均阴性（无骨、肺、脑转移）。',
        pathologyOrg: '国家儿童医学中心 · 病理科与分子诊断中心（模拟）',
        reportRef: 'PATH-2026-CCSK-0311',
        subtypeLabel: '经典型 CCSK · BCOR-ITD · COG Stage II'
      },
      boneBrainAssessments: [
        { assessedOn: '2026-03-12', timepointLabel: 'baseline', tumorBedMm: 0.0, bcorCtdnaVaf: 6.40, boneBrainMetGrade: 0, serumAlp: 245, imagingNoteVerbatim: '右肾切除术后第 3 天基线：术区肾床 R0 无残余（0.0 mm）；骨显像与头颅增强 MRI 双阴性（0 级），血浆 BCOR-ITD ctDNA 6.40%。', scanOrg: '儿童医学中心影像科（模拟）', note: '基线无远隔转移' },
        { assessedOn: '2026-05-06', timepointLabel: 'post_rt_w6', tumorBedMm: 0.0, bcorCtdnaVaf: 0.18, boneBrainMetGrade: 0, serumAlp: 218, imagingNoteVerbatim: '右侧腹 10.8 Gy IMRT 放疗及 Regimen I 前 6 周后：肾床 0.0 mm，ctDNA 降至 0.18%（下降 >97%），骨脑防线 0 级。', scanOrg: '儿童医学中心影像科（模拟）', note: '分子负荷快速清除' },
        { assessedOn: '2026-07-10', timepointLabel: 'mid_chemo', tumorBedMm: 0.0, bcorCtdnaVaf: 0.00, boneBrainMetGrade: 0, serumAlp: 226, imagingNoteVerbatim: 'Regimen I 第 15 周中期复查：腹盆增强 MRI 与头颅增强 MRI 阴性（0 级），血浆 BCOR-ITD ctDNA 彻底转阴（0.00%）。', scanOrg: '儿童医学中心影像科（模拟）', note: 'ctDNA 分子学清零' },
        { assessedOn: '2026-09-18', timepointLabel: 'eot', tumorBedMm: 0.0, bcorCtdnaVaf: 0.00, boneBrainMetGrade: 0, serumAlp: 238, imagingNoteVerbatim: '24 周全疗程结疗评估：肾床 0.0 mm，头颅增强 MRI 及全身 WB-MRI 均阴性（0 级），ctDNA 0.00%。', scanOrg: '儿童医学中心影像科（模拟）', note: '结疗完全缓解' },
        { assessedOn: '2026-11-20', timepointLabel: 'fu_2m', tumorBedMm: 0.0, bcorCtdnaVaf: 0.00, boneBrainMetGrade: 0, serumAlp: 252, imagingNoteVerbatim: '结疗后 2 个月复查：腹盆增强 MRI 术区清晰，头颅增强 MRI 阴性（0 级），ctDNA 持续 0.00%。', scanOrg: '儿童医学中心影像科（模拟）', note: '持续无病缓解' }
      ],
      treatments: [
        { courseKind: 'radical_nephrectomy_ln', title: '右肾根治性切除 + 9 枚淋巴结采样术', regimenText: '经腹横切口一期右肾根治性切除术（整块切除 Gerota 筋膜内患肾及输尿管，无破裂 R0）+ 右肾门及腔主间区域淋巴结系统采样 9 枚（0/9 N0）', startDate: '2026-03-09', endDate: '2026-03-09', rtDoseGy: null, cycleCount: 9, cumulativeNote: '满足 ≥7 枚淋巴结采样质控；肾窦小静脉受累阳性定为 COG Stage II', statusText: '已完成', org: '儿童肿瘤外科（模拟）', note: '术后恢复平稳，左孤立肾即刻启动代偿' },
        { courseKind: 'flank_met_radiotherapy', title: '右侧腹部瘤床全椎体对称 IMRT 放疗（10.8 Gy）', regimenText: '术后第 8 天启动右侧腹瘤床调强放疗 10.8 Gy / 6 次（1.8 Gy/f），将 T11–L3 全椎体横径对称均质包入靶区防脊柱侧弯', startDate: '2026-03-17', endDate: '2026-03-24', rtDoseGy: 10.8, cycleCount: 6, cumulativeNote: '左侧健存孤立肾平均受照剂量仅 0.9 Gy（<1.5 Gy 安全阈值）', statusText: '已完成', org: '儿童放疗中心（模拟）', note: '无放射性肠炎，Hb 维持 ≥105 g/L' },
        { courseKind: 'cog_aren0321_regimen_i', title: 'COG AREN0321 Regimen I 强化化疗（24 周 VDC/CE）', regimenText: 'VDC（长春新碱 0.05mg/kg + 多柔比星 45mg/m² 联右雷佐生 + 环磷酰胺）与 CE（环磷酰胺 440mg/m²/d×5d 配美司钠 + 依托泊苷 100mg/m²/d×5d）交替 24 周', startDate: '2026-03-26', endDate: '2026-09-18', rtDoseGy: null, cycleCount: 8, cumulativeNote: '多柔比星累积 225 mg/m² 全程 10:1 右雷佐生护心；第 6 周一过性 1 级镜下血尿经美司钠增量 48h 消退', statusText: '已完成', org: '儿童血液肿瘤科（模拟）', note: '按期完成 24 周全疗程，ctDNA 清零' }
      ],
      labs: [
        /* 组 1: tumor_bed_molecular */
        { metricKey: 'TUMOR_BED_DIAM', date: '2026-03-12', carePhase: '术后基线', value: 0.0, unit: 'mm', method: '腹盆增强MRI', org: '儿童医学中心（模拟）', note: 'R0 切除无残余' },
        { metricKey: 'TUMOR_BED_DIAM', date: '2026-05-06', carePhase: '放疗+Regimen I W6', value: 0.0, unit: 'mm', method: '腹部高频超声', org: '儿童医学中心（模拟）', note: '术区清晰' },
        { metricKey: 'TUMOR_BED_DIAM', date: '2026-07-10', carePhase: 'Regimen I W15', value: 0.0, unit: 'mm', method: '腹盆增强MRI', org: '儿童医学中心（模拟）', note: '无复发征象' },
        { metricKey: 'TUMOR_BED_DIAM', date: '2026-09-18', carePhase: '24周结疗评估', value: 0.0, unit: 'mm', method: '腹盆增强MRI', org: '儿童医学中心（模拟）', note: '持续 0.0 mm' },
        { metricKey: 'TUMOR_BED_DIAM', date: '2026-11-20', carePhase: '结疗后2月', value: 0.0, unit: 'mm', method: '腹盆增强MRI', org: '儿童医学中心（模拟）', note: '持续无病缓解' },
        { metricKey: 'BCOR_CTDNA_VAF', date: '2026-03-12', carePhase: '术后基线', value: 6.40, unit: '%', method: 'ddPCR液体活检', org: '分子诊断中心（模拟）', note: '围术期 BCOR-ITD 基线阳性' },
        { metricKey: 'BCOR_CTDNA_VAF', date: '2026-05-06', carePhase: '放疗+Regimen I W6', value: 0.18, unit: '%', method: 'ddPCR液体活检', org: '分子诊断中心（模拟）', note: '快速下降 >97%' },
        { metricKey: 'BCOR_CTDNA_VAF', date: '2026-07-10', carePhase: 'Regimen I W15', value: 0.00, unit: '%', method: 'ddPCR液体活检', org: '分子诊断中心（模拟）', note: '<0.01% 分子学彻底转阴' },
        { metricKey: 'BCOR_CTDNA_VAF', date: '2026-09-18', carePhase: '24周结疗评估', value: 0.00, unit: '%', method: 'ddPCR液体活检', org: '分子诊断中心（模拟）', note: '持续阴性' },
        { metricKey: 'BCOR_CTDNA_VAF', date: '2026-11-20', carePhase: '结疗后2月', value: 0.00, unit: '%', method: 'ddPCR液体活检', org: '分子诊断中心（模拟）', note: '分子学持续 CR' },
        /* 组 2: bone_brain_defense */
        { metricKey: 'BONE_BRAIN_MET_GRADE', date: '2026-03-12', carePhase: '术后基线', value: 0, unit: '级', method: '骨显像+头颅增强MRI', org: '儿童医学中心（模拟）', note: '双阴性 0 级' },
        { metricKey: 'BONE_BRAIN_MET_GRADE', date: '2026-05-06', carePhase: '第6周随访', value: 0, unit: '级', method: '头颅MRI+胸腹CT', org: '儿童医学中心（模拟）', note: '0 级' },
        { metricKey: 'BONE_BRAIN_MET_GRADE', date: '2026-07-10', carePhase: '第15周中期', value: 0, unit: '级', method: '头颅增强MRI', org: '儿童医学中心（模拟）', note: '脑实质防线 0 级' },
        { metricKey: 'BONE_BRAIN_MET_GRADE', date: '2026-09-18', carePhase: '24周结疗', value: 0, unit: '级', method: 'WB-MRI+头颅MRI', org: '儿童医学中心（模拟）', note: '双阴性 0 级' },
        { metricKey: 'BONE_BRAIN_MET_GRADE', date: '2026-11-20', carePhase: '结疗后2月', value: 0, unit: '级', method: '头颅增强MRI', org: '儿童医学中心（模拟）', note: '稳固 0 级' },
        { metricKey: 'SERUM_ALP', date: '2026-03-12', carePhase: '术后基线', value: 245, unit: 'U/L', refLow: 140, refHigh: 420, method: '生化常规', org: '儿童医学中心（模拟）', note: '儿童正常生长期范围' },
        { metricKey: 'SERUM_ALP', date: '2026-05-06', carePhase: '第6周', value: 218, unit: 'U/L', refLow: 140, refHigh: 420, method: '生化常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_ALP', date: '2026-07-10', carePhase: '第15周', value: 226, unit: 'U/L', refLow: 140, refHigh: 420, method: '生化常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_ALP', date: '2026-09-18', carePhase: '结疗评估', value: 238, unit: 'U/L', refLow: 140, refHigh: 420, method: '生化常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_ALP', date: '2026-11-20', carePhase: '结疗后2月', value: 252, unit: 'U/L', refLow: 140, refHigh: 420, method: '生化常规', org: '儿童医学中心（模拟）', note: '正常' },
        /* 组 3: solitary_kidney_gfr */
        { metricKey: 'SERUM_CREATININE', date: '2026-03-12', carePhase: '术后适应期', value: 33, unit: 'μmol/L', refLow: 18, refHigh: 45, method: '酶法肌酐', org: '儿童医学中心（模拟）', note: '孤立肾稳定' },
        { metricKey: 'SERUM_CREATININE', date: '2026-05-06', carePhase: '第6周', value: 32, unit: 'μmol/L', refLow: 18, refHigh: 45, method: '酶法肌酐', org: '儿童医学中心（模拟）', note: '良好' },
        { metricKey: 'SERUM_CREATININE', date: '2026-07-10', carePhase: '第15周', value: 31, unit: 'μmol/L', refLow: 18, refHigh: 45, method: '酶法肌酐', org: '儿童医学中心（模拟）', note: '良好' },
        { metricKey: 'SERUM_CREATININE', date: '2026-09-18', carePhase: '结疗评估', value: 32, unit: 'μmol/L', refLow: 18, refHigh: 45, method: '酶法肌酐', org: '儿童医学中心（模拟）', note: '良好' },
        { metricKey: 'SERUM_CREATININE', date: '2026-11-20', carePhase: '结疗后2月', value: 31, unit: 'μmol/L', refLow: 18, refHigh: 45, method: '酶法肌酐', org: '儿童医学中心（模拟）', note: '孤立肾储备优异' },
        { metricKey: 'EGFR_SCHWARTZ', date: '2026-03-12', carePhase: '术后适应期', value: 102.8, unit: 'mL/min/1.73m²', refLow: 90, refHigh: 140, method: '改良Schwartz', org: '儿童医学中心（模拟）', note: '身高 93.0 cm' },
        { metricKey: 'EGFR_SCHWARTZ', date: '2026-05-06', carePhase: '第6周', value: 106.6, unit: 'mL/min/1.73m²', refLow: 90, refHigh: 140, method: '改良Schwartz', org: '儿童医学中心（模拟）', note: '代偿稳步提升' },
        { metricKey: 'EGFR_SCHWARTZ', date: '2026-07-10', carePhase: '第15周', value: 111.2, unit: 'mL/min/1.73m²', refLow: 90, refHigh: 140, method: '改良Schwartz', org: '儿童医学中心（模拟）', note: '大于 100' },
        { metricKey: 'EGFR_SCHWARTZ', date: '2026-09-18', carePhase: '结疗评估', value: 109.7, unit: 'mL/min/1.73m²', refLow: 90, refHigh: 140, method: '改良Schwartz', org: '儿童医学中心（模拟）', note: '身高 96.2 cm' },
        { metricKey: 'EGFR_SCHWARTZ', date: '2026-11-20', carePhase: '结疗后2月', value: 114.8, unit: 'mL/min/1.73m²', refLow: 90, refHigh: 140, method: '改良Schwartz', org: '儿童医学中心（模拟）', note: '身高 97.5 cm，储备充足' },
        { metricKey: 'CYSTATIN_C', date: '2026-03-12', carePhase: '术后适应期', value: 0.84, unit: 'mg/L', refLow: 0.55, refHigh: 1.05, method: '免疫比浊法', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'CYSTATIN_C', date: '2026-05-06', carePhase: '第6周', value: 0.80, unit: 'mg/L', refLow: 0.55, refHigh: 1.05, method: '免疫比浊法', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'CYSTATIN_C', date: '2026-07-10', carePhase: '第15周', value: 0.78, unit: 'mg/L', refLow: 0.55, refHigh: 1.05, method: '免疫比浊法', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'CYSTATIN_C', date: '2026-09-18', carePhase: '结疗评估', value: 0.77, unit: 'mg/L', refLow: 0.55, refHigh: 1.05, method: '免疫比浊法', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'CYSTATIN_C', date: '2026-11-20', carePhase: '结疗后2月', value: 0.75, unit: 'mg/L', refLow: 0.55, refHigh: 1.05, method: '免疫比浊法', org: '儿童医学中心（模拟）', note: '与 eGFR 一致印证正常' },
        /* 组 4: tubular_proteinuria */
        { metricKey: 'UACR_LEVEL', date: '2026-03-12', carePhase: '术后基线', value: 12.0, unit: 'mg/g', refLow: 0, refHigh: 30, method: '晨尿UACR', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'UACR_LEVEL', date: '2026-05-06', carePhase: '第6周', value: 16.5, unit: 'mg/g', refLow: 0, refHigh: 30, method: '晨尿UACR', org: '儿童医学中心（模拟）', note: '正常 <30' },
        { metricKey: 'UACR_LEVEL', date: '2026-07-10', carePhase: '第15周', value: 14.2, unit: 'mg/g', refLow: 0, refHigh: 30, method: '晨尿UACR', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'UACR_LEVEL', date: '2026-09-18', carePhase: '结疗评估', value: 13.0, unit: 'mg/g', refLow: 0, refHigh: 30, method: '晨尿UACR', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'UACR_LEVEL', date: '2026-11-20', carePhase: '结疗后2月', value: 11.5, unit: 'mg/g', refLow: 0, refHigh: 30, method: '晨尿UACR', org: '儿童医学中心（模拟）', note: '无高滤过蛋白尿' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-03-12', carePhase: '术后基线', value: 1.62, unit: 'mmol/L', refLow: 1.2, refHigh: 2.1, method: '生化电解质', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-05-06', carePhase: '第6周', value: 1.54, unit: 'mmol/L', refLow: 1.2, refHigh: 2.1, method: '生化电解质', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-07-10', carePhase: '第15周', value: 1.58, unit: 'mmol/L', refLow: 1.2, refHigh: 2.1, method: '生化电解质', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-09-18', carePhase: '结疗评估', value: 1.60, unit: 'mmol/L', refLow: 1.2, refHigh: 2.1, method: '生化电解质', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-11-20', carePhase: '结疗后2月', value: 1.64, unit: 'mmol/L', refLow: 1.2, refHigh: 2.1, method: '生化电解质', org: '儿童医学中心（模拟）', note: '肾小管重吸收正常' },
        { metricKey: 'HEMATURIA_GRADE', date: '2026-03-12', carePhase: '术后基线', value: 0, unit: '级', method: '尿常规镜检', org: '儿童医学中心（模拟）', note: '0 级' },
        { metricKey: 'HEMATURIA_GRADE', date: '2026-05-06', carePhase: 'CTX周期W6', value: 1, unit: '级', method: '尿常规镜检', org: '儿童医学中心（模拟）', note: '镜下 RBC 8-12/HPF 无尿痛，美司钠追加至120%后48h消退' },
        { metricKey: 'HEMATURIA_GRADE', date: '2026-07-10', carePhase: '第15周', value: 0, unit: '级', method: '尿常规镜检', org: '儿童医学中心（模拟）', note: '转阴 0 级' },
        { metricKey: 'HEMATURIA_GRADE', date: '2026-09-18', carePhase: '结疗评估', value: 0, unit: '级', method: '尿常规镜检', org: '儿童医学中心（模拟）', note: '0 级' },
        { metricKey: 'HEMATURIA_GRADE', date: '2026-11-20', carePhase: '结疗后2月', value: 0, unit: '级', method: '尿常规镜检', org: '儿童医学中心（模拟）', note: '0 级' },
        /* 组 5: solitary_kidney_bp */
        { metricKey: 'CONTRA_KIDNEY_LEN', date: '2026-03-12', carePhase: '术后基线', value: 66.0, unit: 'mm', method: '泌尿系彩超', org: '儿童医学中心（模拟）', note: '左健肾基线长径' },
        { metricKey: 'CONTRA_KIDNEY_LEN', date: '2026-05-06', carePhase: '第6周', value: 68.5, unit: 'mm', method: '泌尿系彩超', org: '儿童医学中心（模拟）', note: '良性代偿肥大启动' },
        { metricKey: 'CONTRA_KIDNEY_LEN', date: '2026-07-10', carePhase: '第15周', value: 71.0, unit: 'mm', method: '泌尿系彩超', org: '儿童医学中心（模拟）', note: '皮髓质分界清晰 RI 0.62' },
        { metricKey: 'CONTRA_KIDNEY_LEN', date: '2026-09-18', carePhase: '结疗评估', value: 73.2, unit: 'mm', method: '泌尿系彩超', org: '儿童医学中心（模拟）', note: '代偿良好' },
        { metricKey: 'CONTRA_KIDNEY_LEN', date: '2026-11-20', carePhase: '结疗后2月', value: 75.0, unit: 'mm', method: '泌尿系彩超', org: '儿童医学中心（模拟）', note: '左孤立肾良性代偿达 75.0 mm' },
        { metricKey: 'SBP_PERCENTILE', date: '2026-03-12', carePhase: '术后基线', value: 58, unit: 'P%', refLow: 10, refHigh: 90, method: '儿童袖带血压', org: '儿童医学中心（模拟）', note: '94/56 mmHg，正常' },
        { metricKey: 'SBP_PERCENTILE', date: '2026-05-06', carePhase: '第6周', value: 55, unit: 'P%', refLow: 10, refHigh: 90, method: '儿童袖带血压', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SBP_PERCENTILE', date: '2026-07-10', carePhase: '第15周', value: 54, unit: 'P%', refLow: 10, refHigh: 90, method: '儿童袖带血压', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SBP_PERCENTILE', date: '2026-09-18', carePhase: '结疗评估', value: 52, unit: 'P%', refLow: 10, refHigh: 90, method: '儿童袖带血压', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SBP_PERCENTILE', date: '2026-11-20', carePhase: '结疗后2月', value: 53, unit: 'P%', refLow: 10, refHigh: 90, method: '儿童袖带血压', org: '儿童医学中心（模拟）', note: '95/58 mmHg，理想' },
        /* 组 6: dox_cardiac_guard */
        { metricKey: 'ECHO_LVEF', date: '2026-03-12', carePhase: '化疗前基线', value: 67, unit: '%', refLow: 55, refHigh: 75, method: '心脏彩超', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'ECHO_LVEF', date: '2026-05-06', carePhase: 'DOX 90 mg/m²', value: 66, unit: '%', refLow: 55, refHigh: 75, method: '心脏彩超', org: '儿童医学中心（模拟）', note: '联用右雷佐生' },
        { metricKey: 'ECHO_LVEF', date: '2026-07-10', carePhase: 'DOX 180 mg/m²', value: 65, unit: '%', refLow: 55, refHigh: 75, method: '心脏彩超', org: '儿童医学中心（模拟）', note: '稳定' },
        { metricKey: 'ECHO_LVEF', date: '2026-09-18', carePhase: 'DOX 225 mg/m² 封顶', value: 65, unit: '%', refLow: 55, refHigh: 75, method: '心脏彩超', org: '儿童医学中心（模拟）', note: '心功能稳健' },
        { metricKey: 'ECHO_LVEF', date: '2026-11-20', carePhase: '结疗后2月', value: 66, unit: '%', refLow: 55, refHigh: 75, method: '心脏彩超', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'ECHO_GLS', date: '2026-03-12', carePhase: '化疗前基线', value: 21.4, unit: '%', refLow: 18, refHigh: 25, method: '斑点追踪超声', org: '儿童医学中心（模拟）', note: '应变正常' },
        { metricKey: 'ECHO_GLS', date: '2026-05-06', carePhase: 'DOX 90 mg/m²', value: 21.0, unit: '%', refLow: 18, refHigh: 25, method: '斑点追踪超声', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'ECHO_GLS', date: '2026-07-10', carePhase: 'DOX 180 mg/m²', value: 20.3, unit: '%', refLow: 18, refHigh: 25, method: '斑点追踪超声', org: '儿童医学中心（模拟）', note: '未见亚临床下降' },
        { metricKey: 'ECHO_GLS', date: '2026-09-18', carePhase: 'DOX 225 mg/m² 封顶', value: 20.1, unit: '%', refLow: 18, refHigh: 25, method: '斑点追踪超声', org: '儿童医学中心（模拟）', note: '正常 ≥18%' },
        { metricKey: 'ECHO_GLS', date: '2026-11-20', carePhase: '结疗后2月', value: 20.8, unit: '%', refLow: 18, refHigh: 25, method: '斑点追踪超声', org: '儿童医学中心（模拟）', note: '良好' },
        { metricKey: 'NT_PROBNP', date: '2026-03-12', carePhase: '基线', value: 68, unit: 'pg/mL', refLow: 0, refHigh: 150, method: '电化学发光', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'NT_PROBNP', date: '2026-05-06', carePhase: '第6周', value: 85, unit: 'pg/mL', refLow: 0, refHigh: 150, method: '电化学发光', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'NT_PROBNP', date: '2026-07-10', carePhase: '第15周', value: 96, unit: 'pg/mL', refLow: 0, refHigh: 150, method: '电化学发光', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'NT_PROBNP', date: '2026-09-18', carePhase: '结疗评估', value: 82, unit: 'pg/mL', refLow: 0, refHigh: 150, method: '电化学发光', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'NT_PROBNP', date: '2026-11-20', carePhase: '结疗后2月', value: 62, unit: 'pg/mL', refLow: 0, refHigh: 150, method: '电化学发光', org: '儿童医学中心（模拟）', note: '回落至基线' },
        /* 组 7: hematology_tolerance */
        { metricKey: 'ANC', date: '2026-03-12', carePhase: '术后基线', value: 4.20, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'ANC', date: '2026-05-06', carePhase: 'CE周期d10回升', value: 0.68, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血常规', org: '儿童医学中心（模拟）', note: 'G-CSF 支持无发热度过' },
        { metricKey: 'ANC', date: '2026-07-10', carePhase: '第15周准入', value: 1.65, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血常规', org: '儿童医学中心（模拟）', note: '准入达标' },
        { metricKey: 'ANC', date: '2026-09-18', carePhase: '结疗评估', value: 2.40, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血常规', org: '儿童医学中心（模拟）', note: '恢复正常' },
        { metricKey: 'ANC', date: '2026-11-20', carePhase: '结疗后2月', value: 3.15, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血常规', org: '儿童医学中心（模拟）', note: '良好' },
        { metricKey: 'PLT', date: '2026-03-12', carePhase: '术后基线', value: 345, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'PLT', date: '2026-05-06', carePhase: 'CE周期d10', value: 82, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血常规', org: '儿童医学中心（模拟）', note: '轻度下降后自愈' },
        { metricKey: 'PLT', date: '2026-07-10', carePhase: '第15周', value: 168, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'PLT', date: '2026-09-18', carePhase: '结疗评估', value: 235, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'PLT', date: '2026-11-20', carePhase: '结疗后2月', value: 276, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'HB', date: '2026-03-12', carePhase: '术后基线', value: 112, unit: 'g/L', refLow: 110, refHigh: 145, method: '血常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'HB', date: '2026-05-06', carePhase: 'CE周期', value: 96, unit: 'g/L', refLow: 110, refHigh: 145, method: '血常规', org: '儿童医学中心（模拟）', note: '轻度贫血' },
        { metricKey: 'HB', date: '2026-07-10', carePhase: '第15周', value: 108, unit: 'g/L', refLow: 110, refHigh: 145, method: '血常规', org: '儿童医学中心（模拟）', note: '稳步回升' },
        { metricKey: 'HB', date: '2026-09-18', carePhase: '结疗评估', value: 119, unit: 'g/L', refLow: 110, refHigh: 145, method: '血常规', org: '儿童医学中心（模拟）', note: '恢复正常' },
        { metricKey: 'HB', date: '2026-11-20', carePhase: '结疗后2月', value: 126, unit: 'g/L', refLow: 110, refHigh: 145, method: '血常规', org: '儿童医学中心（模拟）', note: '正常' },
        /* 组 8: vcr_rt_neuro */
        { metricKey: 'VCR_NEURO_GRADE', date: '2026-03-12', carePhase: '术后基线', value: 0, unit: '级', method: '神经查体', org: '儿童医学中心（模拟）', note: '0 级' },
        { metricKey: 'VCR_NEURO_GRADE', date: '2026-05-06', carePhase: '密集VCR期', value: 1, unit: '级', method: '神经查体', org: '儿童医学中心（模拟）', note: '跟腱反射略减弱+大便偏干，乳果糖调理' },
        { metricKey: 'VCR_NEURO_GRADE', date: '2026-07-10', carePhase: '第15周', value: 1, unit: '级', method: '神经查体', org: '儿童医学中心（模拟）', note: '步态稳，维持 1 级' },
        { metricKey: 'VCR_NEURO_GRADE', date: '2026-09-18', carePhase: '结疗评估', value: 0, unit: '级', method: '神经查体', org: '儿童医学中心（模拟）', note: '恢复 0 级' },
        { metricKey: 'VCR_NEURO_GRADE', date: '2026-11-20', carePhase: '结疗后2月', value: 0, unit: '级', method: '神经查体', org: '儿童医学中心（模拟）', note: '完全正常 0 级' },
        /* 组 9: growth_spine_qol */
        { metricKey: 'HEIGHT_SDS', date: '2026-03-12', carePhase: '术后基线', value: 0.10, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '儿保测量', org: '儿童医学中心（模拟）', note: '93.0 cm' },
        { metricKey: 'HEIGHT_SDS', date: '2026-05-06', carePhase: '第6周', value: 0.05, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '儿保测量', org: '儿童医学中心（模拟）', note: '稳定' },
        { metricKey: 'HEIGHT_SDS', date: '2026-07-10', carePhase: '第15周', value: 0.08, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '儿保测量', org: '儿童医学中心（模拟）', note: '稳步生长' },
        { metricKey: 'HEIGHT_SDS', date: '2026-09-18', carePhase: '结疗评估', value: 0.12, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '儿保测量', org: '儿童医学中心（模拟）', note: '96.2 cm' },
        { metricKey: 'HEIGHT_SDS', date: '2026-11-20', carePhase: '结疗后2月', value: 0.18, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '儿保测量', org: '儿童医学中心（模拟）', note: '97.5 cm，脊柱对称无侧弯' },
        { metricKey: 'BMI_SDS', date: '2026-03-12', carePhase: '术后基线', value: -0.15, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '营养评估', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'BMI_SDS', date: '2026-05-06', carePhase: '第6周', value: -0.38, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '营养评估', org: '儿童医学中心（模拟）', note: '化疗期轻度偏瘦' },
        { metricKey: 'BMI_SDS', date: '2026-07-10', carePhase: '第15周', value: -0.22, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '营养评估', org: '儿童医学中心（模拟）', note: '营养回升' },
        { metricKey: 'BMI_SDS', date: '2026-09-18', carePhase: '结疗评估', value: -0.05, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '营养评估', org: '儿童医学中心（模拟）', note: '理想' },
        { metricKey: 'BMI_SDS', date: '2026-11-20', carePhase: '结疗后2月', value: 0.08, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '营养评估', org: '儿童医学中心（模拟）', note: '追赶良好' },
        { metricKey: 'LANSKY_SCORE', date: '2026-03-12', carePhase: '术后恢复', value: 70, unit: '分', refLow: 80, refHigh: 100, method: '体能评估', org: '儿童医学中心（模拟）', note: '术后休养中' },
        { metricKey: 'LANSKY_SCORE', date: '2026-05-06', carePhase: '第6周', value: 80, unit: '分', refLow: 80, refHigh: 100, method: '体能评估', org: '儿童医学中心（模拟）', note: '日常活动正常' },
        { metricKey: 'LANSKY_SCORE', date: '2026-07-10', carePhase: '第15周', value: 90, unit: '分', refLow: 80, refHigh: 100, method: '体能评估', org: '儿童医学中心（模拟）', note: '活泼好动' },
        { metricKey: 'LANSKY_SCORE', date: '2026-09-18', carePhase: '结疗评估', value: 90, unit: '分', refLow: 80, refHigh: 100, method: '体能评估', org: '儿童医学中心（模拟）', note: '良好' },
        { metricKey: 'LANSKY_SCORE', date: '2026-11-20', carePhase: '结疗后2月', value: 100, unit: '分', refLow: 80, refHigh: 100, method: '体能评估', org: '儿童医学中心（模拟）', note: '准备春季入幼儿园小班' }
      ],
      solitaryKidneyLogs: [
        { loggedOn: '2026-03-12', creatinineUmol: 33, egfrSchwartz: 102.8, cystatinC: 0.84, uacrLevel: 12.0, serumPhosphorus: 1.62, hematuriaGrade: 0, contraKidneyLenMm: 66.0, sbpPercentile: 58, nephroGuardNote: '右肾切除术后左孤立肾适应良好，贴妥禁用 NSAIDs 警示卡', org: '儿童肾脏肿瘤科（模拟）' },
        { loggedOn: '2026-05-06', creatinineUmol: 32, egfrSchwartz: 106.6, cystatinC: 0.80, uacrLevel: 16.5, serumPhosphorus: 1.54, hematuriaGrade: 1, contraKidneyLenMm: 68.5, sbpPercentile: 55, nephroGuardNote: 'CTX 周期末 1 级镜下血尿，美司钠增量至 120% 并水化 48h 消退', org: '儿童肾脏肿瘤科（模拟）' },
        { loggedOn: '2026-11-20', creatinineUmol: 31, egfrSchwartz: 114.8, cystatinC: 0.75, uacrLevel: 11.5, serumPhosphorus: 1.64, hematuriaGrade: 0, contraKidneyLenMm: 75.0, sbpPercentile: 53, nephroGuardNote: '左孤立肾良性代偿肥大至 75.0 mm，血压与 UACR 理想', org: '儿童肾脏肿瘤科（模拟）' }
      ],
      cardiacVcrLogs: [
        { loggedOn: '2026-03-12', echoLvefPct: 67, echoGlsPct: 21.4, ntProbnpPgml: 68, doxCumulativeMgm2: 0, dexrazoxaneNote: '化疗前心脏基线', org: '儿童心内科（模拟）' },
        { loggedOn: '2026-09-18', echoLvefPct: 65, echoGlsPct: 20.1, ntProbnpPgml: 82, doxCumulativeMgm2: 225, dexrazoxaneNote: '多柔比星累积 225 mg/m² 全程 10:1 右雷佐生护心，GLS 维持 >20%', org: '儿童心内科（模拟）' },
        { loggedOn: '2026-11-20', echoLvefPct: 66, echoGlsPct: 20.8, ntProbnpPgml: 62, doxCumulativeMgm2: 225, dexrazoxaneNote: '结疗后 2 个月心功能稳健', org: '儿童心内科（模拟）' }
      ],
      chemoVcrToleranceLogs: [
        { assessedOn: '2026-05-06', regimenCycleText: 'Regimen I CE W6', ancVal: 0.68, pltVal: 82, hbVal: 96, vcrNeuroGrade: 1, neuroPjpNote: '1 级跟腱反射减弱+便秘予乳果糖；SMZ-TMP 每周 3 天防 PJP', org: '儿童血液肿瘤科（模拟）' },
        { assessedOn: '2026-11-20', regimenCycleText: '结疗后 2 月', ancVal: 3.15, pltVal: 276, hbVal: 126, vcrNeuroGrade: 0, neuroPjpNote: '血象与神经查体均恢复正常 0 级', org: '儿童血液肿瘤科（模拟）' }
      ],
      growthSpineLogs: [
        { loggedOn: '2026-03-12', heightCm: 93.0, heightSds: 0.10, bmiSds: -0.15, lanskyScore: 70, spineSymmetryNote: 'T11–L3 全椎体对称勾画 10.8 Gy', solitarySportNote: '术后休养期' },
        { loggedOn: '2026-11-20', heightCm: 97.5, heightSds: 0.18, bmiSds: 0.08, lanskyScore: 100, spineSymmetryNote: 'Adams 前屈试验脊柱对称无侧弯', solitarySportNote: '可正常入幼儿园小班，禁腰腹冲撞运动' }
      ],
      meds: [
        { name: '复方磺胺甲噁唑片（SMZ-TMP）', schedule: '每周连服 3 天口服预防 PJP（结疗后按医嘱停药）', since: '2026-03-26', note: '强化化疗期感染预防' },
        { name: '对乙酰氨基酚口服混悬液（备用退热）', schedule: '孤立肾家庭唯一备选退热药，按体重医嘱使用；终身严禁使用布洛芬/美洛昔康等 NSAIDs', since: '2026-03-12', note: '孤立肾用药红线' }
      ],
      visitPrep: [
        { kind: 'question', content: '结疗后 2 个月头颅增强 MRI 与 BCOR-ITD ctDNA 均为阴性，接下来第 6 个月复查是继续头颅增强 MRI 还是需要同时加做全身 WB-MRI？', sourceRef: '远期脑实质复发防线（0 级）', selectedForExport: true, addedOn: '2026-11-20', answeredOn: null },
        { kind: 'question', content: '明年春季准备入幼儿园小班，除了「禁用布洛芬等 NSAIDs」医疗警示卡外，幼儿园午睡和户外滑梯活动有哪些需要提前和老师交代的？', sourceRef: '左侧孤立肾保护与 Lansky 100 分', selectedForExport: true, addedOn: '2026-11-20', answeredOn: null }
      ],
      feelings: [
        { kind: 'brain_mri_anxiety', notedOn: '2026-11-19', topic: '每次等头颅增强 MRI 结果时的紧张心情（仅本机可见）', body: '虽然沐阳已经结疗，但每次带他进磁共振室查头颅增强 MRI 的那 30 分钟心里还是悬着的。看到「脑实质无异常强化、ctDNA 0.00%」那一刻才敢长舒一口气。', author: '家长', private: true }
      ],
      reports: [
        { reportKey: 'CCSK-PATH-01', title: '右肾根治切除病理 + BCOR-ITD 96bp NGS 报告', kind: '病理与BCOR/YWHAE分子分型', reportedOn: '2026-03-11', sourceState: '原件已登记', keyFinding: '经典型 CCSK，BCOR+/Cyclin D1+/WT1-/INI1+，BCOR Exon 15 ITD 96bp 阳性，0/9 N0，肾窦小静脉受累+（COG Stage II）' },
        { reportKey: 'CCSK-MRI-02', title: '结疗后 2 个月头颅增强 MRI + 腹盆 MRI + ctDNA', kind: '骨显像与头颅增强MRI', reportedOn: '2026-11-20', sourceState: '原件已登记', keyFinding: '头颅及腹盆腔无复发（0 级），BCOR-ITD ctDNA 0.00%，左孤立肾长径 75.0 mm' }
      ],
      docs: [
        { name: '2026-03-11_右肾CCSK病理与BCOR-ITD_NGS.pdf', docType: '病理/分子原件', docDate: '2026-03-11', state: '已核对' },
        { name: '2026-11-20_头颅增强MRI与左孤立肾超声.pdf', docType: '影像报告', docDate: '2026-11-20', state: '已核对' }
      ],
      hospitals: [
        { name: '国家儿童医学中心（模拟）', dept: '儿童肿瘤外科 / 血液肿瘤科', contact: '周二上午儿童肾肿瘤多学科门诊' }
      ],
      savedTrials: [
        { nctId: 'NCT05382195', recordId: 'CTGOV:NCT05382195', tierLabel: '字段都对得上', matchedCount: 4, checkedCount: 4, unknownCount: 1, statusNote: 'RECRUITING（登记状态，未核实）' },
        { nctId: 'NCT05914820', recordId: 'CTGOV:NCT05914820', tierLabel: '字段都对得上', matchedCount: 3, checkedCount: 3, unknownCount: 1, statusNote: 'RECRUITING（登记状态，未核实）' }
      ]
    },
    {
      id: 'profile-b',
      name: '沈知夏（模拟档案 B · 4 岁 6 个月女童）',
      ageYears: 5,
      tag: '左肾黏液-上皮样 CCSK · YWHAE::NUTM2B · SIOP Stage IV（左髂骨转移 CR）',
      headline: '左肾罕见 t(10;17) YWHAE::NUTM2B 融合 CCSK 伴初诊左髂骨孤立溶骨转移（SIOP Stage IV）；经 6 周 AVD 新辅助缩瘤→延期左肾切除（2/11 N+）→术后 34 周 ICE/CVD + 侧腹 10.8 Gy / 左髂骨 25.2 Gy 放疗，髂骨转移灶硬化转阴（3 级→0 级）、ctDNA 清零、右孤立肾长径 83.5 mm。',
      anchorDate: '2026-02-15',
      anchorLabel: 'SIOP 术前 AVD 新辅助 → 延期左肾切除与高危强化起点',
      actionPlan: '【病历原话摘录】1）每 3–6 个月复查头颅增强 MRI、全身弥散 WB-MRI（监测左髂骨陈旧硬化灶）及血浆 YWHAE::NUTM2B ctDNA；2）右侧孤立肾曾经历异环磷酰胺一过性失磷（已恢复），每 3 个月查血磷、晨尿 UACR、Schwartz eGFR、胱抑素 C 及血压百分位；3）左足背屈肌力已完全恢复正常（VCR 0 级），继续巩固平衡步态训练；4）多柔比星累积 250 mg/m²（联用右雷佐生），定期复查 LVEF 与 GLS。',
      dashKeys: ['BONE_BRAIN_MET_GRADE', 'BCOR_CTDNA_VAF', 'SERUM_PHOSPHORUS', 'VCR_NEURO_GRADE'],
      isDemo: true,
      pathology: {
        specimenDate: '2026-02-14',
        primarySite: '左肾巨块（8.8 × 7.5 cm）伴左髂骨翼孤立性溶骨转移灶（1.6 cm）',
        histologyText: '经后腹膜同轴粗针穿刺及延期左肾切除标本：黏液-上皮样混合型 CCSK；IHC：Cyclin D1(弥漫强+ >95%)、BCOR(局灶弱+，警惕漏诊陷阱)、NGFR(+)、WT1(-)、PAX8(-)、CD34(-)、INI1(保留+)。',
        whoSubtypeText: 'WHO 5th：肾透明细胞肉瘤黏液-上皮样亚型（Myxoid-Epithelioid CCSK）',
        molecularGeneticsText: 'RNA-seq 与 FISH 确诊平衡易位 t(10;17)(q22;p13) YWHAE::NUTM2B（exon 5 :: exon 2）融合阳性（BCOR-ITD 阴性）；血浆 YWHAE::NUTM2B ctDNA 基线丰度 11.20%。',
        cogSiopStageText: 'SIOP-RTSG UMBRELLA Stage IV（High-Risk 组：初诊伴左髂骨孤立溶骨转移 SUVmax 6.8，局部评估淋巴结 2/11 N+、R0）',
        lnSinusStatusText: '延期根治性左肾切除术采样腹主动脉旁区域淋巴结 11 枚，其中 2 枚见化疗后坏死及少量残余瘤细胞（2/11 N+），手术切缘阴性（R0）。',
        metBaselineText: '首诊 ¹⁸F-FDG PET-CT 与 WB-MRI 示左髂骨翼 1.6 cm 溶骨灶（SUVmax 6.8）；胸部螺旋 CT 与头颅增强 MRI 阴性。',
        pathologyOrg: '儿童肿瘤协同中心 · 病理与 RNA-seq 平台（模拟）',
        reportRef: 'PATH-2026-CCSK-0214',
        subtypeLabel: 'YWHAE::NUTM2B t(10;17) · SIOP Stage IV'
      },
      boneBrainAssessments: [
        { assessedOn: '2026-02-15', timepointLabel: 'baseline', tumorBedMm: 88.0, bcorCtdnaVaf: 11.20, boneBrainMetGrade: 3, serumAlp: 468, imagingNoteVerbatim: '首诊基线：左肾巨块 88.0 mm；左髂骨翼 1.6 cm 溶骨转移灶 PET SUVmax 6.8（3 级），头颅增强 MRI 阴性。', scanOrg: '儿童医学中心核医学科（模拟）', note: '初诊骨转移 3 级' },
        { assessedOn: '2026-04-08', timepointLabel: 'post_avd_op', tumorBedMm: 0.0, bcorCtdnaVaf: 0.85, boneBrainMetGrade: 2, serumAlp: 355, imagingNoteVerbatim: '6 周 AVD 新辅助缩瘤至 52 mm 后完成延期 R0 左肾切除（肾床 0.0 mm）；左髂骨转移灶 SUVmax 降至 2.6，边缘开始硬化（2 级）。', scanOrg: '儿童医学中心影像科（模拟）', note: '手术 R0 + 骨灶缓解' },
        { assessedOn: '2026-06-22', timepointLabel: 'mid_ice_rt', tumorBedMm: 0.0, bcorCtdnaVaf: 0.04, boneBrainMetGrade: 2, serumAlp: 290, imagingNoteVerbatim: '术后 ICE/CVD 强化第 12 周 + 左腹 10.8 Gy 及左髂骨 25.2 Gy 放疗后：ctDNA 降至 0.04%，髂骨灶继续硬化缩窄（2 级）。', scanOrg: '儿童医学中心影像科（模拟）', note: '放化疗协同缓解' },
        { assessedOn: '2026-09-10', timepointLabel: 'w24_eval', tumorBedMm: 0.0, bcorCtdnaVaf: 0.00, boneBrainMetGrade: 1, serumAlp: 248, imagingNoteVerbatim: '第 24 周 WB-MRI 示左髂骨仅留陈旧骨硬化修复斑、DWI 无受限（1 级），头颅增强 MRI 阴性，ctDNA 0.00%。', scanOrg: '儿童医学中心影像科（模拟）', note: '分子清零' },
        { assessedOn: '2026-11-22', timepointLabel: 'eot_w34', tumorBedMm: 0.0, bcorCtdnaVaf: 0.00, boneBrainMetGrade: 0, serumAlp: 235, imagingNoteVerbatim: '34 周全疗程结疗 PET-CT：左髂骨完全成骨硬化且代谢阴性（SUVmax 1.3，0 级），头颅增强 MRI 持续阴性，ctDNA 0.00%。', scanOrg: '儿童医学中心核医学科（模拟）', note: '影像与分子双 CR' }
      ],
      treatments: [
        { courseKind: 'siop_umbrella_avd_ice', title: 'SIOP 术前 6 周 AVD 新辅助 + 术后 34 周 ICE/CVD 强化', regimenText: '术前 6 周 AVD（放线菌素 D + 长春新碱 + 多柔比星 50mg/m²）缩瘤；术后 34 周高危 ICE（异环磷酰胺 3g/m²/d×3d + 美司钠 + 按 GFR 计算卡铂 + 依托泊苷）与 CVD 交替（多柔比星封顶 250 mg/m² + 右雷佐生）', startDate: '2026-02-16', endDate: '2026-11-22', rtDoseGy: null, cycleCount: 10, cumulativeNote: 'ICE 周期一过性失磷（1.06 mmol/L）与 VCR 2 级足背屈无力经口服补磷与夜间 AFO 矫形器完全逆转', statusText: '已完成', org: '儿童血液肿瘤科（模拟）', note: '左髂骨转移与 ctDNA 双清零' },
        { courseKind: 'radical_nephrectomy_ln', title: '延期开腹左肾根治性切除 + 11 枚淋巴结清扫', regimenText: '新辅助缩瘤后行延期开腹左肾根治性切除（R0）+ 腹主动脉旁淋巴结系统清扫 11 枚（2/11 见化疗后坏死及少量残余 N+）', startDate: '2026-04-01', endDate: '2026-04-01', rtDoseGy: null, cycleCount: 11, cumulativeNote: '完整 R0 切除无破裂；满足 ≥7 枚淋巴结质控', statusText: '已完成', org: '儿童肿瘤外科（模拟）', note: '术后右孤立肾功能平稳' },
        { courseKind: 'flank_met_radiotherapy', title: '左侧腹瘤床 10.8 Gy + 左髂骨转移灶 25.2 Gy 精确放疗', regimenText: '左侧腹部瘤床全椎体对称 IMRT 10.8 Gy/6f + 左髂骨翼孤立骨转移灶局部巩固放疗 25.2 Gy/14f', startDate: '2026-05-18', endDate: '2026-06-08', rtDoseGy: 25.2, cycleCount: 14, cumulativeNote: '严格保护右侧健存孤立肾及右侧卵巢', statusText: '已完成', org: '儿童放疗中心（模拟）', note: '左髂骨骨痛完全消失并硬化愈合' }
      ],
      labs: [
        /* 组 1: tumor_bed_molecular */
        { metricKey: 'TUMOR_BED_DIAM', date: '2026-02-15', carePhase: '首诊基线', value: 88.0, unit: 'mm', method: '腹盆增强MRI', org: '儿童医学中心（模拟）', note: '左肾原发巨块 8.8×7.5 cm' },
        { metricKey: 'TUMOR_BED_DIAM', date: '2026-04-08', carePhase: '延期左肾切除后', value: 0.0, unit: 'mm', method: '腹盆增强MRI', org: '儿童医学中心（模拟）', note: '新辅助缩至52mm后 R0 切除' },
        { metricKey: 'TUMOR_BED_DIAM', date: '2026-06-22', carePhase: '术后ICE+放疗后', value: 0.0, unit: 'mm', method: '腹盆增强MRI', org: '儿童医学中心（模拟）', note: '无局部残余' },
        { metricKey: 'TUMOR_BED_DIAM', date: '2026-09-10', carePhase: '强化第24周', value: 0.0, unit: 'mm', method: 'WB-MRI', org: '儿童医学中心（模拟）', note: '持续 0.0 mm' },
        { metricKey: 'TUMOR_BED_DIAM', date: '2026-11-22', carePhase: '34周结疗', value: 0.0, unit: 'mm', method: 'PET-CT/MRI', org: '儿童医学中心（模拟）', note: '完全缓解 CR' },
        { metricKey: 'BCOR_CTDNA_VAF', date: '2026-02-15', carePhase: '首诊基线', value: 11.20, unit: '%', method: 'YWHAE融合ddPCR', org: '分子诊断中心（模拟）', note: 'YWHAE::NUTM2B 融合 ctDNA' },
        { metricKey: 'BCOR_CTDNA_VAF', date: '2026-04-08', carePhase: '延期左肾切除后', value: 0.85, unit: '%', method: 'YWHAE融合ddPCR', org: '分子诊断中心（模拟）', note: '术后显著下降' },
        { metricKey: 'BCOR_CTDNA_VAF', date: '2026-06-22', carePhase: '术后ICE+放疗后', value: 0.04, unit: '%', method: 'YWHAE融合ddPCR', org: '分子诊断中心（模拟）', note: '接近清零' },
        { metricKey: 'BCOR_CTDNA_VAF', date: '2026-09-10', carePhase: '强化第24周', value: 0.00, unit: '%', method: 'YWHAE融合ddPCR', org: '分子诊断中心（模拟）', note: '彻底清零' },
        { metricKey: 'BCOR_CTDNA_VAF', date: '2026-11-22', carePhase: '34周结疗', value: 0.00, unit: '%', method: 'YWHAE融合ddPCR', org: '分子诊断中心（模拟）', note: '分子学 CR' },
        /* 组 2: bone_brain_defense */
        { metricKey: 'BONE_BRAIN_MET_GRADE', date: '2026-02-15', carePhase: '首诊基线', value: 3, unit: '级', method: 'PET-CT+头颅MRI', org: '儿童医学中心（模拟）', note: '左髂骨孤立溶骨灶 SUVmax 6.8（3级），头颅阴性' },
        { metricKey: 'BONE_BRAIN_MET_GRADE', date: '2026-04-08', carePhase: '新辅助术后', value: 2, unit: '级', method: 'PET-CT', org: '儿童医学中心（模拟）', note: 'SUVmax 降至 2.6，边缘硬化（2级）' },
        { metricKey: 'BONE_BRAIN_MET_GRADE', date: '2026-06-22', carePhase: '放疗巩固后', value: 2, unit: '级', method: 'WB-MRI', org: '儿童医学中心（模拟）', note: '继续硬化缓解（2级）' },
        { metricKey: 'BONE_BRAIN_MET_GRADE', date: '2026-09-10', carePhase: '强化第24周', value: 1, unit: '级', method: 'WB-MRI+头颅MRI', org: '儿童医学中心（模拟）', note: '陈旧骨硬化修复斑（1级）' },
        { metricKey: 'BONE_BRAIN_MET_GRADE', date: '2026-11-22', carePhase: '34周结疗', value: 0, unit: '级', method: 'PET-CT+头颅MRI', org: '儿童医学中心（模拟）', note: '髂骨代谢阴性（SUVmax 1.3）+头颅阴性（0级）' },
        { metricKey: 'SERUM_ALP', date: '2026-02-15', carePhase: '首诊基线', value: 468, unit: 'U/L', refLow: 140, refHigh: 420, method: '生化常规', org: '儿童医学中心（模拟）', note: '轻度高于上限，反映骨溶骨活跃' },
        { metricKey: 'SERUM_ALP', date: '2026-04-08', carePhase: '新辅助术后', value: 355, unit: 'U/L', refLow: 140, refHigh: 420, method: '生化常规', org: '儿童医学中心（模拟）', note: '回落至正常' },
        { metricKey: 'SERUM_ALP', date: '2026-06-22', carePhase: '强化中期', value: 290, unit: 'U/L', refLow: 140, refHigh: 420, method: '生化常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_ALP', date: '2026-09-10', carePhase: '第24周', value: 248, unit: 'U/L', refLow: 140, refHigh: 420, method: '生化常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_ALP', date: '2026-11-22', carePhase: '34周结疗', value: 235, unit: 'U/L', refLow: 140, refHigh: 420, method: '生化常规', org: '儿童医学中心（模拟）', note: '正常' },
        /* 组 3: solitary_kidney_gfr */
        { metricKey: 'SERUM_CREATININE', date: '2026-02-15', carePhase: '术前双肾基线', value: 34, unit: 'μmol/L', refLow: 22, refHigh: 52, method: '酶法肌酐', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_CREATININE', date: '2026-04-08', carePhase: '左肾切除术后', value: 41, unit: 'μmol/L', refLow: 22, refHigh: 52, method: '酶法肌酐', org: '儿童医学中心（模拟）', note: '孤立肾早期适应' },
        { metricKey: 'SERUM_CREATININE', date: '2026-06-22', carePhase: 'ICE强化期', value: 44, unit: 'μmol/L', refLow: 22, refHigh: 52, method: '酶法肌酐', org: '儿童医学中心（模拟）', note: '按GFR校准卡铂AUC' },
        { metricKey: 'SERUM_CREATININE', date: '2026-09-10', carePhase: '强化后期', value: 42, unit: 'μmol/L', refLow: 22, refHigh: 52, method: '酶法肌酐', org: '儿童医学中心（模拟）', note: '稳步回落' },
        { metricKey: 'SERUM_CREATININE', date: '2026-11-22', carePhase: '34周结疗', value: 41, unit: 'μmol/L', refLow: 22, refHigh: 52, method: '酶法肌酐', org: '儿童医学中心（模拟）', note: '稳定' },
        { metricKey: 'EGFR_SCHWARTZ', date: '2026-02-15', carePhase: '术前双肾基线', value: 114.9, unit: 'mL/min/1.73m²', refLow: 90, refHigh: 140, method: '改良Schwartz', org: '儿童医学中心（模拟）', note: '身高 107.0 cm' },
        { metricKey: 'EGFR_SCHWARTZ', date: '2026-04-08', carePhase: '左肾切除术后', value: 95.6, unit: 'mL/min/1.73m²', refLow: 90, refHigh: 140, method: '改良Schwartz', org: '儿童医学中心（模拟）', note: '身高 107.4 cm' },
        { metricKey: 'EGFR_SCHWARTZ', date: '2026-06-22', carePhase: 'ICE强化期', value: 89.6, unit: 'mL/min/1.73m²', refLow: 90, refHigh: 140, method: '改良Schwartz', org: '儿童医学中心（模拟）', note: '一过性轻度下降，停用肾毒性药' },
        { metricKey: 'EGFR_SCHWARTZ', date: '2026-09-10', carePhase: '强化后期', value: 94.7, unit: 'mL/min/1.73m²', refLow: 90, refHigh: 140, method: '改良Schwartz', org: '儿童医学中心（模拟）', note: '恢复 >90' },
        { metricKey: 'EGFR_SCHWARTZ', date: '2026-11-22', carePhase: '34周结疗', value: 98.6, unit: 'mL/min/1.73m²', refLow: 90, refHigh: 140, method: '改良Schwartz', org: '儿童医学中心（模拟）', note: '身高 110.8 cm，稳健恢复' },
        { metricKey: 'CYSTATIN_C', date: '2026-02-15', carePhase: '基线', value: 0.72, unit: 'mg/L', refLow: 0.55, refHigh: 1.05, method: '免疫比浊法', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'CYSTATIN_C', date: '2026-04-08', carePhase: '术后', value: 0.88, unit: 'mg/L', refLow: 0.55, refHigh: 1.05, method: '免疫比浊法', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'CYSTATIN_C', date: '2026-06-22', carePhase: 'ICE强化期', value: 0.94, unit: 'mg/L', refLow: 0.55, refHigh: 1.05, method: '免疫比浊法', org: '儿童医学中心（模拟）', note: '接近上限但未超标' },
        { metricKey: 'CYSTATIN_C', date: '2026-09-10', carePhase: '强化后期', value: 0.89, unit: 'mg/L', refLow: 0.55, refHigh: 1.05, method: '免疫比浊法', org: '儿童医学中心（模拟）', note: '回落' },
        { metricKey: 'CYSTATIN_C', date: '2026-11-22', carePhase: '34周结疗', value: 0.85, unit: 'mg/L', refLow: 0.55, refHigh: 1.05, method: '免疫比浊法', org: '儿童医学中心（模拟）', note: '正常' },
        /* 组 4: tubular_proteinuria */
        { metricKey: 'UACR_LEVEL', date: '2026-02-15', carePhase: '基线', value: 10.5, unit: 'mg/g', refLow: 0, refHigh: 30, method: '晨尿UACR', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'UACR_LEVEL', date: '2026-04-08', carePhase: '术后', value: 18.0, unit: 'mg/g', refLow: 0, refHigh: 30, method: '晨尿UACR', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'UACR_LEVEL', date: '2026-06-22', carePhase: 'ICE强化期', value: 38.0, unit: 'mg/g', refLow: 0, refHigh: 30, method: '晨尿UACR', org: '儿童医学中心（模拟）', note: '一过性微量白蛋白尿' },
        { metricKey: 'UACR_LEVEL', date: '2026-09-10', carePhase: '强化后期', value: 24.5, unit: 'mg/g', refLow: 0, refHigh: 30, method: '晨尿UACR', org: '儿童医学中心（模拟）', note: '回落至正常 <30' },
        { metricKey: 'UACR_LEVEL', date: '2026-11-22', carePhase: '34周结疗', value: 16.0, unit: 'mg/g', refLow: 0, refHigh: 30, method: '晨尿UACR', org: '儿童医学中心（模拟）', note: '完全恢复' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-02-15', carePhase: '基线', value: 1.56, unit: 'mmol/L', refLow: 1.2, refHigh: 2.1, method: '生化电解质', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-04-08', carePhase: '术后', value: 1.48, unit: 'mmol/L', refLow: 1.2, refHigh: 2.1, method: '生化电解质', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-06-22', carePhase: 'ICE异环磷酰胺期', value: 1.06, unit: 'mmol/L', refLow: 1.2, refHigh: 2.1, method: '生化电解质', org: '儿童医学中心（模拟）', note: '轻度近端肾小管失磷，予口服中性磷补充' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-09-10', carePhase: '强化后期', value: 1.32, unit: 'mmol/L', refLow: 1.2, refHigh: 2.1, method: '生化电解质', org: '儿童医学中心（模拟）', note: '恢复正常' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-11-22', carePhase: '34周结疗', value: 1.45, unit: 'mmol/L', refLow: 1.2, refHigh: 2.1, method: '生化电解质', org: '儿童医学中心（模拟）', note: '肾小管功能恢复' },
        { metricKey: 'HEMATURIA_GRADE', date: '2026-02-15', carePhase: '基线', value: 0, unit: '级', method: '尿常规镜检', org: '儿童医学中心（模拟）', note: '0 级' },
        { metricKey: 'HEMATURIA_GRADE', date: '2026-04-08', carePhase: '术后', value: 0, unit: '级', method: '尿常规镜检', org: '儿童医学中心（模拟）', note: '0 级' },
        { metricKey: 'HEMATURIA_GRADE', date: '2026-06-22', carePhase: 'ICE强化期', value: 1, unit: '级', method: '尿常规镜检', org: '儿童医学中心（模拟）', note: '一过性 1 级镜下血尿，美司钠水化缓解' },
        { metricKey: 'HEMATURIA_GRADE', date: '2026-09-10', carePhase: '强化后期', value: 0, unit: '级', method: '尿常规镜检', org: '儿童医学中心（模拟）', note: '0 级' },
        { metricKey: 'HEMATURIA_GRADE', date: '2026-11-22', carePhase: '34周结疗', value: 0, unit: '级', method: '尿常规镜检', org: '儿童医学中心（模拟）', note: '0 级' },
        /* 组 5: solitary_kidney_bp */
        { metricKey: 'CONTRA_KIDNEY_LEN', date: '2026-02-15', carePhase: '基线', value: 74.0, unit: 'mm', method: '泌尿系彩超', org: '儿童医学中心（模拟）', note: '右健肾基线' },
        { metricKey: 'CONTRA_KIDNEY_LEN', date: '2026-04-08', carePhase: '术后', value: 76.8, unit: 'mm', method: '泌尿系彩超', org: '儿童医学中心（模拟）', note: '代偿增长' },
        { metricKey: 'CONTRA_KIDNEY_LEN', date: '2026-06-22', carePhase: '强化中期', value: 79.5, unit: 'mm', method: '泌尿系彩超', org: '儿童医学中心（模拟）', note: '良好' },
        { metricKey: 'CONTRA_KIDNEY_LEN', date: '2026-09-10', carePhase: '强化后期', value: 81.8, unit: 'mm', method: '泌尿系彩超', org: '儿童医学中心（模拟）', note: '良好' },
        { metricKey: 'CONTRA_KIDNEY_LEN', date: '2026-11-22', carePhase: '34周结疗', value: 83.5, unit: 'mm', method: '泌尿系彩超', org: '儿童医学中心（模拟）', note: '右孤立肾代偿达 83.5 mm' },
        { metricKey: 'SBP_PERCENTILE', date: '2026-02-15', carePhase: '基线', value: 62, unit: 'P%', refLow: 10, refHigh: 90, method: '儿童袖带血压', org: '儿童医学中心（模拟）', note: '98/60 mmHg' },
        { metricKey: 'SBP_PERCENTILE', date: '2026-04-08', carePhase: '术后', value: 68, unit: 'P%', refLow: 10, refHigh: 90, method: '儿童袖带血压', org: '儿童医学中心（模拟）', note: '正常 <90 P%' },
        { metricKey: 'SBP_PERCENTILE', date: '2026-06-22', carePhase: '强化中期', value: 64, unit: 'P%', refLow: 10, refHigh: 90, method: '儿童袖带血压', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SBP_PERCENTILE', date: '2026-09-10', carePhase: '强化后期', value: 61, unit: 'P%', refLow: 10, refHigh: 90, method: '儿童袖带血压', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SBP_PERCENTILE', date: '2026-11-22', carePhase: '34周结疗', value: 60, unit: 'P%', refLow: 10, refHigh: 90, method: '儿童袖带血压', org: '儿童医学中心（模拟）', note: '正常' },
        /* 组 6: dox_cardiac_guard */
        { metricKey: 'ECHO_LVEF', date: '2026-02-15', carePhase: '基线', value: 66, unit: '%', refLow: 55, refHigh: 75, method: '心脏彩超', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'ECHO_LVEF', date: '2026-04-08', carePhase: 'DOX 50 mg/m²', value: 65, unit: '%', refLow: 55, refHigh: 75, method: '心脏彩超', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'ECHO_LVEF', date: '2026-06-22', carePhase: 'DOX 150 mg/m²', value: 63, unit: '%', refLow: 55, refHigh: 75, method: '心脏彩超', org: '儿童医学中心（模拟）', note: '联用右雷佐生' },
        { metricKey: 'ECHO_LVEF', date: '2026-09-10', carePhase: 'DOX 250 mg/m² 封顶', value: 62, unit: '%', refLow: 55, refHigh: 75, method: '心脏彩超', org: '儿童医学中心（模拟）', note: '正常 ≥55%' },
        { metricKey: 'ECHO_LVEF', date: '2026-11-22', carePhase: '34周结疗', value: 64, unit: '%', refLow: 55, refHigh: 75, method: '心脏彩超', org: '儿童医学中心（模拟）', note: '稳健回升' },
        { metricKey: 'ECHO_GLS', date: '2026-02-15', carePhase: '基线', value: 21.2, unit: '%', refLow: 18, refHigh: 25, method: '斑点追踪超声', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'ECHO_GLS', date: '2026-04-08', carePhase: 'DOX 50 mg/m²', value: 20.8, unit: '%', refLow: 18, refHigh: 25, method: '斑点追踪超声', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'ECHO_GLS', date: '2026-06-22', carePhase: 'DOX 150 mg/m²', value: 19.6, unit: '%', refLow: 18, refHigh: 25, method: '斑点追踪超声', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'ECHO_GLS', date: '2026-09-10', carePhase: 'DOX 250 mg/m² 封顶', value: 19.2, unit: '%', refLow: 18, refHigh: 25, method: '斑点追踪超声', org: '儿童医学中心（模拟）', note: '保持 ≥18%' },
        { metricKey: 'ECHO_GLS', date: '2026-11-22', carePhase: '34周结疗', value: 20.0, unit: '%', refLow: 18, refHigh: 25, method: '斑点追踪超声', org: '儿童医学中心（模拟）', note: '恢复理想' },
        { metricKey: 'NT_PROBNP', date: '2026-02-15', carePhase: '基线', value: 58, unit: 'pg/mL', refLow: 0, refHigh: 150, method: '电化学发光', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'NT_PROBNP', date: '2026-04-08', carePhase: '术后', value: 74, unit: 'pg/mL', refLow: 0, refHigh: 150, method: '电化学发光', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'NT_PROBNP', date: '2026-06-22', carePhase: '强化中期', value: 112, unit: 'pg/mL', refLow: 0, refHigh: 150, method: '电化学发光', org: '儿童医学中心（模拟）', note: '水化期轻度波动' },
        { metricKey: 'NT_PROBNP', date: '2026-09-10', carePhase: '第24周', value: 105, unit: 'pg/mL', refLow: 0, refHigh: 150, method: '电化学发光', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'NT_PROBNP', date: '2026-11-22', carePhase: '34周结疗', value: 70, unit: 'pg/mL', refLow: 0, refHigh: 150, method: '电化学发光', org: '儿童医学中心（模拟）', note: '恢复基线' },
        /* 组 7: hematology_tolerance */
        { metricKey: 'ANC', date: '2026-02-15', carePhase: '首诊基线', value: 4.85, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'ANC', date: '2026-04-08', carePhase: '围术期', value: 2.10, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'ANC', date: '2026-06-22', carePhase: 'ICE d11 低谷', value: 0.35, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血常规', org: '儿童医学中心（模拟）', note: 'G-CSF 支持无发热平稳度过' },
        { metricKey: 'ANC', date: '2026-09-10', carePhase: '第24周准入', value: 1.52, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血常规', org: '儿童医学中心（模拟）', note: '达标' },
        { metricKey: 'ANC', date: '2026-11-22', carePhase: '34周结疗', value: 2.68, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'PLT', date: '2026-02-15', carePhase: '首诊基线', value: 360, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'PLT', date: '2026-04-08', carePhase: '围术期', value: 215, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'PLT', date: '2026-06-22', carePhase: 'ICE d11 低谷', value: 54, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血常规', org: '儿童医学中心（模拟）', note: '未出血，自愈回升' },
        { metricKey: 'PLT', date: '2026-09-10', carePhase: '第24周', value: 145, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血常规', org: '儿童医学中心（模拟）', note: '接近正常' },
        { metricKey: 'PLT', date: '2026-11-22', carePhase: '34周结疗', value: 224, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'HB', date: '2026-02-15', carePhase: '首诊基线', value: 109, unit: 'g/L', refLow: 110, refHigh: 145, method: '血常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'HB', date: '2026-04-08', carePhase: '围术期', value: 114, unit: 'g/L', refLow: 110, refHigh: 145, method: '血常规', org: '儿童医学中心（模拟）', note: '放疗前达标 ≥100' },
        { metricKey: 'HB', date: '2026-06-22', carePhase: 'ICE强化期', value: 91, unit: 'g/L', refLow: 110, refHigh: 145, method: '血常规', org: '儿童医学中心（模拟）', note: '轻度贫血' },
        { metricKey: 'HB', date: '2026-09-10', carePhase: '第24周', value: 106, unit: 'g/L', refLow: 110, refHigh: 145, method: '血常规', org: '儿童医学中心（模拟）', note: '稳步回升' },
        { metricKey: 'HB', date: '2026-11-22', carePhase: '34周结疗', value: 121, unit: 'g/L', refLow: 110, refHigh: 145, method: '血常规', org: '儿童医学中心（模拟）', note: '恢复正常' },
        /* 组 8: vcr_rt_neuro */
        { metricKey: 'VCR_NEURO_GRADE', date: '2026-02-15', carePhase: '首诊基线', value: 0, unit: '级', method: '神经查体', org: '儿童医学中心（模拟）', note: '0 级' },
        { metricKey: 'VCR_NEURO_GRADE', date: '2026-04-08', carePhase: 'AVD后', value: 1, unit: '级', method: '神经查体', org: '儿童医学中心（模拟）', note: '轻度腱反射减弱' },
        { metricKey: 'VCR_NEURO_GRADE', date: '2026-06-22', carePhase: '强化中期', value: 2, unit: '级', method: '神经查体', org: '儿童医学中心（模拟）', note: '左足背屈无力微跛，暂缓1剂VCR+配戴夜间AFO矫形器' },
        { metricKey: 'VCR_NEURO_GRADE', date: '2026-09-10', carePhase: '第24周', value: 1, unit: '级', method: '神经查体', org: '儿童医学中心（模拟）', note: '肌力恢复至4+/5级，行走平稳' },
        { metricKey: 'VCR_NEURO_GRADE', date: '2026-11-22', carePhase: '34周结疗', value: 0, unit: '级', method: '神经查体', org: '儿童医学中心（模拟）', note: '步态与精细动作完全恢复 0 级' },
        /* 组 9: growth_spine_qol */
        { metricKey: 'HEIGHT_SDS', date: '2026-02-15', carePhase: '基线', value: 0.22, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '儿保测量', org: '儿童医学中心（模拟）', note: '107.0 cm' },
        { metricKey: 'HEIGHT_SDS', date: '2026-04-08', carePhase: '术后', value: 0.18, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '儿保测量', org: '儿童医学中心（模拟）', note: '107.4 cm' },
        { metricKey: 'HEIGHT_SDS', date: '2026-06-22', carePhase: '强化期', value: 0.12, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '儿保测量', org: '儿童医学中心（模拟）', note: '肠内营养支持' },
        { metricKey: 'HEIGHT_SDS', date: '2026-09-10', carePhase: '第24周', value: 0.15, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '儿保测量', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'HEIGHT_SDS', date: '2026-11-22', carePhase: '34周结疗', value: 0.20, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '儿保测量', org: '儿童医学中心（模拟）', note: '110.8 cm，生长追赶理想' },
        { metricKey: 'BMI_SDS', date: '2026-02-15', carePhase: '基线', value: -0.20, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '营养评估', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'BMI_SDS', date: '2026-04-08', carePhase: '术后', value: -0.32, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '营养评估', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'BMI_SDS', date: '2026-06-22', carePhase: '强化期', value: -0.45, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '营养评估', org: '儿童医学中心（模拟）', note: '高蛋白支持' },
        { metricKey: 'BMI_SDS', date: '2026-09-10', carePhase: '第24周', value: -0.18, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '营养评估', org: '儿童医学中心（模拟）', note: '迅速回升' },
        { metricKey: 'BMI_SDS', date: '2026-11-22', carePhase: '34周结疗', value: 0.02, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '营养评估', org: '儿童医学中心（模拟）', note: '理想' },
        { metricKey: 'LANSKY_SCORE', date: '2026-02-15', carePhase: '基线', value: 70, unit: '分', refLow: 80, refHigh: 100, method: '体能评估', org: '儿童医学中心（模拟）', note: '左髂骨转移轻度跛行痛' },
        { metricKey: 'LANSKY_SCORE', date: '2026-04-08', carePhase: '术后', value: 80, unit: '分', refLow: 80, refHigh: 100, method: '体能评估', org: '儿童医学中心（模拟）', note: '骨痛消失' },
        { metricKey: 'LANSKY_SCORE', date: '2026-06-22', carePhase: '强化期', value: 80, unit: '分', refLow: 80, refHigh: 100, method: '体能评估', org: '儿童医学中心（模拟）', note: 'AFO 辅助步态训练' },
        { metricKey: 'LANSKY_SCORE', date: '2026-09-10', carePhase: '第24周', value: 90, unit: '分', refLow: 80, refHigh: 100, method: '体能评估', org: '儿童医学中心（模拟）', note: '行走平稳' },
        { metricKey: 'LANSKY_SCORE', date: '2026-11-22', carePhase: '34周结疗', value: 100, unit: '分', refLow: 80, refHigh: 100, method: '体能评估', org: '儿童医学中心（模拟）', note: '活泼跑跳无骨痛，返幼儿园大班' }
      ],
      solitaryKidneyLogs: [
        { loggedOn: '2026-04-08', creatinineUmol: 41, egfrSchwartz: 95.6, cystatinC: 0.88, uacrLevel: 18.0, serumPhosphorus: 1.48, hematuriaGrade: 0, contraKidneyLenMm: 76.8, sbpPercentile: 68, nephroGuardNote: '延期左肾切除后右孤立肾适应良好', org: '儿童肾脏肿瘤科（模拟）' },
        { loggedOn: '2026-06-22', creatinineUmol: 44, egfrSchwartz: 89.6, cystatinC: 0.94, uacrLevel: 38.0, serumPhosphorus: 1.06, hematuriaGrade: 1, contraKidneyLenMm: 79.5, sbpPercentile: 64, nephroGuardNote: 'ICE 强化中期轻度肾小管失磷（1.06）与微量白蛋白尿（38），予口服中性磷补充', org: '儿童肾脏肿瘤科（模拟）' },
        { loggedOn: '2026-11-22', creatinineUmol: 41, egfrSchwartz: 98.6, cystatinC: 0.85, uacrLevel: 16.0, serumPhosphorus: 1.45, hematuriaGrade: 0, contraKidneyLenMm: 83.5, sbpPercentile: 60, nephroGuardNote: '血磷与 UACR 全面恢复正常，右孤立肾长径 83.5 mm', org: '儿童肾脏肿瘤科（模拟）' }
      ],
      cardiacVcrLogs: [
        { loggedOn: '2026-02-15', echoLvefPct: 66, echoGlsPct: 21.2, ntProbnpPgml: 58, doxCumulativeMgm2: 0, dexrazoxaneNote: '化疗前基线', org: '儿童心内科（模拟）' },
        { loggedOn: '2026-11-22', echoLvefPct: 64, echoGlsPct: 20.0, ntProbnpPgml: 70, doxCumulativeMgm2: 250, dexrazoxaneNote: '累积多柔比星 250 mg/m² + 右雷佐生，GLS 维持 20.0%', org: '儿童心内科（模拟）' }
      ],
      chemoVcrToleranceLogs: [
        { assessedOn: '2026-06-22', regimenCycleText: 'ICE + VCR 强化中期', ancVal: 0.35, pltVal: 54, hbVal: 91, vcrNeuroGrade: 2, neuroPjpNote: '2 级左足背屈无力暂缓 1 剂 VCR 并配戴夜间 AFO 康复', org: '儿童血液肿瘤科（模拟）' },
        { assessedOn: '2026-11-22', regimenCycleText: '34 周结疗', ancVal: 2.68, pltVal: 224, hbVal: 121, vcrNeuroGrade: 0, neuroPjpNote: '步态与精细动作完全恢复 0 级', org: '儿童血液肿瘤科（模拟）' }
      ],
      growthSpineLogs: [
        { loggedOn: '2026-02-15', heightCm: 107.0, heightSds: 0.22, bmiSds: -0.20, lanskyScore: 70, spineSymmetryNote: '基线评估', solitarySportNote: '左髂骨转移轻度跛行' },
        { loggedOn: '2026-11-22', heightCm: 110.8, heightSds: 0.20, bmiSds: 0.02, lanskyScore: 100, spineSymmetryNote: '左侧腹全椎体对称照射后脊柱笔直', solitarySportNote: '返幼儿园大班，禁腰腹冲撞运动' }
      ],
      meds: [
        { name: '复方磺胺甲噁唑片（SMZ-TMP）', schedule: '每周连服 3 天口服预防 PJP（结疗后巩固 3 个月）', since: '2026-04-08', note: '高危强化期感染预防' }
      ],
      visitPrep: [
        { kind: 'question', content: '34 周结疗 PET-CT 显示左髂骨已完全硬化且代谢阴性，后续复查是否每 6 个月做头颅增强 MRI + WB-MRI 即可，无需再频繁做 PET-CT？', sourceRef: '左髂骨转移 CR（0 级）与头颅 MRI 防线', selectedForExport: true, addedOn: '2026-11-22', answeredOn: null },
        { kind: 'question', content: '此前 ICE 周期出现过轻度肾小管失磷（已恢复 1.45 mmol/L），停用口服磷补充剂后第 3 个月需要复查哪些肾小管指标？', sourceRef: '右侧孤立肾肾小管随访', selectedForExport: true, addedOn: '2026-11-22', answeredOn: null }
      ],
      feelings: [
        { kind: 'kidney_worry', notedOn: '2026-06-25', topic: '看到足背屈无力和血磷下降时的担忧（仅本机可见）', body: '6 月强化最重的那两周，知夏走路有点拖脚、血磷也掉到 1.06，我每天晚上帮她穿小支具的时候都很心疼。幸好医生及时调停一剂长春新碱并补了磷，现在结疗了又能活蹦乱跳回幼儿园了。', author: '家长', private: true }
      ],
      reports: [
        { reportKey: 'CCSK-RNA-01', title: '左肾穿刺病理 + RNA-seq YWHAE::NUTM2B 融合报告', kind: '病理与BCOR/YWHAE分子分型', reportedOn: '2026-02-14', sourceState: '原件已登记', keyFinding: '黏液-上皮样 CCSK，Cyclin D1(+ >95%)，BCOR(局灶弱+)，RNA-seq 检出 t(10;17) YWHAE::NUTM2B' },
        { reportKey: 'CCSK-PET-02', title: '34 周结疗 PET-CT + 头颅增强 MRI', kind: '骨显像与头颅增强MRI', reportedOn: '2026-11-22', sourceState: '原件已登记', keyFinding: '左髂骨转移灶完全硬化代谢阴性（SUVmax 1.3，0 级），头颅增强 MRI 阴性，ctDNA 0.00%' }
      ],
      docs: [
        { name: '2026-02-14_左肾CCSK_YWHAE融合RNA-seq.pdf', docType: '病理/分子原件', docDate: '2026-02-14', state: '已核对' },
        { name: '2026-11-22_34周结疗PET-CT与头颅MRI.pdf', docType: '影像报告', docDate: '2026-11-22', state: '已核对' }
      ],
      hospitals: [
        { name: '儿童肿瘤协同中心（模拟）', dept: '儿童肾脏肿瘤多学科组', contact: '周四上午高危实体瘤随访门诊' }
      ],
      savedTrials: [
        { nctId: 'NCT03691571', recordId: 'CTGOV:NCT03691571', tierLabel: '字段都对得上', matchedCount: 4, checkedCount: 4, unknownCount: 1, statusNote: 'RECRUITING（登记状态，未核实）' }
      ]
    }
  ]

  global.DEMO_DATA = {
    TODAY: TODAY,
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    TRIAL_SAMPLES: TRIAL_SAMPLES,
    profiles: profiles
  }
})(typeof window !== 'undefined' ? window : globalThis)
