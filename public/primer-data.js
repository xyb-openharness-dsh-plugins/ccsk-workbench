/* 罕见病 #14 · 疾病概要（儿童肾透明细胞肉瘤 Clear Cell Sarcoma of the Kidney, CCSK · 小清肾宝 CcskPal）
 * 四段固定顺序：definition → evidence → landscape → trend
 * 仅陈述公开指南与实采事实，不作诊断或个体推荐。 */
window.DISEASE_PRIMER = {
  disease: '儿童肾透明细胞肉瘤（Clear Cell Sarcoma of the Kidney, CCSK · ICD-O: 8964/3 · ICD-10: C64）',
  brand: '小清肾宝 CcskPal',
  updated: '2026-11-27',
  disclaimer: '本概要基于公开医学指南与本地整理资料撰写（当前 0 患儿/家长访谈 · 0 临床审核），仅供患儿家长背景认知与儿童肾脏肿瘤复诊沟通准备，不构成诊断、分期推算或个体化用药推荐。',
  sections: [
    {
      id: 'definition',
      title: '1. 定义',
      intro: '肾透明细胞肉瘤（CCSK）是儿童期仅次于肾母细胞瘤（Wilms 瘤）的第二常见原发性肾脏恶性肿瘤，占全部儿童肾脏恶性肿瘤的 3%–5%，好发于 1.5–4 岁幼儿，几乎 100% 为单侧肾髓质起源。85%–90% 由 Xp11.4 的 BCOR 基因第 15 号外显子内部串联重复（BCOR-ITD）驱动，另有 8%–10% 为互斥的 t(10;17)(q22;p13) YWHAE::NUTM2B/E 融合。',
      points: [
        'WHO 5th 病理与分子鉴别 traps：典型免疫组化为 BCOR(+)、Cyclin D1(+)、WT1(-)、PAX8(-)、CD34(瘤细胞-，仅勾勒鸡爪样毛细血管网)、INI1(保留+)。注意 YWHAE::NUTM2 亚型中 BCOR 染色可呈局灶弱阳性或阴性，但 Cyclin D1 仍弥漫强阳性，需依赖 RNA-seq 或 FISH 避免漏诊。',
        'COG（AREN0321）与 SIOP-RTSG UMBRELLA 分期：COG 主张一期直接根治性肾切除，术前经皮穿刺即升为 Stage III；SIOP 主张 ≥6 个月患儿先新辅助化疗再延期手术（经后腹膜同轴穿刺不升期）。两大体系均要求系统采样区域淋巴结（质控目标 ≥7 枚）并连续切片排查肾窦血管受累（一旦阳性至少升 Stage II）。',
        '特征性转移谱与远期脑实质复发防线：早期因突出骨转移被称为「儿童骨转移性肾肿瘤」；在现代含多柔比星方案将 5 年 OS 提升至 85%–90% 后，血脑屏障庇护所导致的远期脑实质复发（占复发 40%–55%，可迟至结疗后 3–8 年）及单侧肾切除后孤立肾终身保护成为随访核心。'
      ],
      sources: [
        {
          org: 'National Cancer Institute (NCI)',
          doc: 'Wilms Tumor and Other Childhood Kidney Tumors Treatment (PDQ) - CCSK',
          version: '2025–2026',
          original: false,
          secondaryUrl: 'https://www.cancer.gov/types/kidney/patient/wilms-treatment-pdq',
          note: 'NCI 儿童肾脏肿瘤（含 CCSK）权威患者科普与分期治疗入口'
        },
        {
          org: 'Children’s Oncology Group (COG)',
          doc: 'AREN0321 / Wilms & CCSK Professional PDQ Summary',
          version: '公开指南条目',
          original: false,
          secondaryUrl: 'https://www.cancer.gov/types/kidney/hp/wilms-treatment-pdq',
          note: 'NCI/COG 儿童肾脏肿瘤（含 CCSK）专业版指南入口'
        }
      ]
    },
    {
      id: 'evidence',
      title: '2. 医学资料规范和指南情况',
      intro: '本工作台仅对照公开权威指南整理客观字段结构，明确标注来源与原件取得状态，所有病理复核、分期认定、放疗勾画与化疗调量均归儿童肿瘤外科与儿童血液肿瘤专科主诊医生。',
      table: {
        head: ['机构', '文件', '版本 / 年份', '原件状态', '本台的用途'],
        rows: [
          ['COG', 'AREN0321 High-Risk Renal Tumors (CCSK Regimen I & Stage-Adapted RT)', '公开研究口径', { url: 'https://clinicaltrials.gov/study/NCT00335556', kind: 'hub', text: '官方研究入口 ↗', note: '对齐 Regimen I 24 周 VDC/CE 交替、225 mg/m² 多柔比星及 Stage I N0 免放疗口径' }, '对齐初治分期、淋巴结采样、侧腹 10.8 Gy 放疗与 Regimen I 随访字段'],
          ['SIOP-RTSG', 'UMBRELLA 2016 Pediatric Renal Tumors Protocol (High-Risk CCSK)', '2016–2025 国际共识', { url: 'https://clinicaltrials.gov/study/NCT03691571', kind: 'hub', text: '官方研究入口 ↗', note: '对齐术前 AV/AVD 新辅助、≥7 枚区域淋巴结质控、肾窦血管受累及术后 ICE/CVD 口径' }, '明确 9 大随访指标分组与骨脑转移/血尿/VCR 离散散点字段，仅照录医生原话'],
          ['NCI CTCAE', 'Common Terminology Criteria for Adverse Events', 'v5.0', { url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf', kind: 'pdf', text: '官方 PDF 原件 ↗' }, '骨髓抑制（ANC/PLT/Hb）、出血性膀胱炎血尿（0–3 级）与长春新碱神经毒性（0–3 级）对照'],
          ['ClinicalTrials.gov', '儿童肾透明细胞肉瘤（CCSK）临床试验离线快照（6 项代表性研究）', '2026-11-27', { url: 'https://clinicaltrials.gov/search?cond=Clear+Cell+Sarcoma+of+the+Kidney', kind: 'hub', text: '官方检索入口 ↗', note: '官方检索入口，本台仅保存离线快照供粗筛对账' }, '展示研究三要素与粗筛符合度（登记状态未核实）']
        ]
      },
      sources: [
        {
          org: 'COG AREN0321',
          doc: 'Treatment of High-Risk Renal Tumors Including CCSK (AREN0321)',
          version: '公开入口',
          entry: true,
          url: 'https://clinicaltrials.gov/study/NCT00335556',
          note: 'COG AREN0321 官方研究登记入口'
        },
        {
          org: 'NCI CTCAE',
          doc: 'CTCAE v5.0 Quick Reference',
          version: 'v5.0',
          original: true,
          kind: 'pdf',
          url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf',
          note: '公开 PDF 原件'
        }
      ]
    },
    {
      id: 'landscape',
      title: '3. 治疗版图与核心监测维度',
      ordering: {
        mode: 'source-order',
        sourceUrl: 'https://www.cancer.gov/types/kidney/patient/wilms-treatment-pdq',
        rationale: '严格按照 COG AREN0321 与 SIOP-RTSG UMBRELLA 公开分类，依次呈现经腹根治性肾切除+≥7枚淋巴结采样、Regimen I / SIOP AVD-ICE 全身化疗、侧腹部 10.8 Gy 全椎体对称放疗及脑/骨复发多学科挽救，不作个体排序推荐。'
      },
      intro: '儿童肾透明细胞肉瘤（CCSK）对包含多柔比星与烷化剂（环磷酰胺/异环磷酰胺）的强化化疗及侧腹部放疗高度敏感，规范化多学科治疗的核心在于守住手术完整性、孤立肾终身储备、心脏护航与全椎体对称放疗四条红线。',
      points: [
        '根治性肾切除术 + ≥7 枚区域淋巴结采样：单侧 CCSK 原则上严禁做保留肾单位部分切除（NSS）；必须整块切除患肾并系统采样同侧肾门及大血管旁淋巴结（目标 ≥7 枚）。COG AREN0321 仅对中心复核且证实 N0 的纯粹 Stage I 免除腹部放疗。',
        'COG Regimen I（24 周 VDC/CE）与 SIOP AVD/ICE（27–34 周）：多柔比星累积 225–250 mg/m² 推荐全程 10:1 联用右雷佐生护心；环磷酰胺/异环磷酰胺必须配伍美司钠（Mesna）与充分水化防出血性膀胱炎，ICE 周期须严密监测血磷与晨尿 UACR 防范近端肾小管失磷。',
        '侧腹部 10.8 Gy 全椎体对称放疗：COG Stage II–IV 及 SIOP Stage II–III 术后 7–14 天内启动侧腹 10.8 Gy 放疗，必须将相邻胸腰椎全椎体对称均质包入靶区防止远期脊柱侧弯，同时严格保护对侧健存孤立肾（平均受照剂量 <1.5–2.0 Gy）。',
        '以上仅为公开指南中的常见治疗路径与监测框架，不代表任何一项适合你；具体手术时机、放疗野设计与化疗调量需要问你的医生。'
      ],
      sources: [
        {
          org: 'National Cancer Institute (NCI)',
          doc: 'Wilms Tumor and Other Childhood Kidney Tumors Treatment (PDQ)',
          version: '2025–2026',
          original: false,
          url: 'https://www.cancer.gov/types/kidney/patient/wilms-treatment-pdq',
          secondaryUrl: 'https://www.cancer.gov/types/kidney/patient/wilms-treatment-pdq',
          note: '儿童肾透明细胞肉瘤手术、Regimen I 与放疗循证科普'
        }
      ]
    },
    {
      id: 'trend',
      title: '4. 临床研究趋势与孤立肾/脑复发长期随访',
      intro: '国际儿童肿瘤协作组正推进基于 BCOR-ITD / YWHAE::NUTM2 血浆 ctDNA 微小残留病（MRD）动态预警、复发阶段 PDGFRA/VEGFR 靶向联合 VIT 以及脑实质复发显微全切+ICE+塞替派 HDCT/ASCT 挽救研究。',
      points: [
        '头颅增强 MRI 防线（头号远期复发部位）：结疗后 3–5 年内建议每 6 个月复查一次头颅增强 MRI（可迟发至结疗后 5–8 年），一旦出现清晨头痛、喷射性呕吐、斜视或步态不稳须立即就诊；脑实质单发复发经显微全切 + ICE + 塞替派 HDCT/ASCT 仍具可观二次治愈机会。',
        '孤立肾终身保护守则：退热镇痛首选对乙酰氨基酚，终身严禁自行服用布洛芬等 NSAIDs 药物；每年复查改良 Schwartz eGFR、胱抑素 C、晨尿 UACR、孤立肾代偿长径与身高校正收缩压百分位，避免剧烈腰腹冲撞运动。',
        '家庭情绪与复诊沟通隔离：家长对于复查头颅 MRI、孤立肾用药禁忌与长春新碱步态恢复的焦虑随记默认开启三出口私密隔离，绝不进入看板摘要、复诊导出或 AI 对话上下文。'
      ],
      sources: [
        {
          org: 'ClinicalTrials.gov',
          doc: 'Clear Cell Sarcoma of the Kidney Clinical Trials Registry',
          version: '2026-11-27 快照',
          original: false,
          url: 'https://clinicaltrials.gov/search?cond=Clear+Cell+Sarcoma+of+the+Kidney',
          secondaryUrl: 'https://clinicaltrials.gov/search?cond=Clear+Cell+Sarcoma+of+the+Kidney',
          note: '登记状态一律未核实，请以官方登记页与主诊医生核实为准'
        }
      ]
    }
  ]
}
