/* 儿童肾透明细胞肉瘤（Clear Cell Sarcoma of the Kidney, CCSK · 小清肾宝 CcskPal · 罕见病 #14）规范化数据模型（schema.sql / 0001_initial）
 *
 * 家族四条契约：
 *   1. 看法恒不为结论（viewpoints 只是患儿家长/照护者视角记录，无 is_conclusion 列）；
 *   2. 显式 null ≠ 0：未知日期、缺失测量值一律 NULL，不用空串或 0 冒充；
 *   3. 更正只新增版本，不覆盖（事实表带 ver 与 superseded_by，历史行保留）；
 *   4. 事实四层不合并（原始文件 / 导入候选 / 核对事实 / 指标观测分表存放）。
 *
 * 肾透明细胞肉瘤（CCSK）数据层红线（0 判读列）：
 *   A. 全库不设任何判读类、分期推算类、危险度推算类或入选资格类列名；
 *   B. WHO 5th 病理免疫组化与分子检测（BCOR-ITD / YWHAE::NUTM2B / Cyclin D1 / WT1 / INI1）、COG 与 SIOP 分期、区域淋巴结采样枚数与肾窦血管受累结论仅原话照录，工作台绝不推算；
 *   C. 9 大分组 21 项核心指标（含 BONE_BRAIN_MET_GRADE / HEMATURIA_GRADE / VCR_NEURO_GRADE 离散散点）仅存客观测量值与自带参考区间；
 *   D. 临床试验匹配仅存核对项数（matched_count / checked_count / unknown_count），pct 读时计算；
 *   E. 私密记录三出口隔离：所有含隐私敏感风险的表均设 is_private（feelings_logs 缺省为 1），
 *      读模型看板摘要 / 复诊导出 / AI 上下文三出口共用同一 filterPublicRecords() 强制排除 is_private=1。
 */

PRAGMA foreign_keys = ON;

/* ---------- 一、档案与页面目录（4） ---------- */

CREATE TABLE IF NOT EXISTS subjects (
  profile_key   TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  age_years     INTEGER,
  meta          TEXT,            -- 侧栏第二行（如 右肾经典型 CCSK · BCOR-ITD · COG Stage II / 左肾 YWHAE::NUTM2B · SIOP Stage IV）
  headline      TEXT,            -- 看板顶部客观事实摘要
  anchor_date   TEXT,            -- 确诊或手术/启治锚点（YYYY-MM-DD，无则 NULL）
  anchor_label  TEXT,            -- 如「右肾根治切除 + 10.8 Gy 放疗与 Regimen I 起点」「SIOP 新辅助 AVD → 延期左肾切除起点」
  action_plan   TEXT,            -- 医生行动计划【原话照录】，界面不生成；无则 NULL
  dash_keys     TEXT,            -- JSON 数组：看板快捷卡键序
  created_on    TEXT,
  is_demo       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS section_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  key         TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, key)
);

CREATE TABLE IF NOT EXISTS metric_defs (
  key           TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL,   -- 9大随访分组 key
  unit          TEXT NOT NULL,
  decimals      INTEGER NOT NULL DEFAULT 1,
  chart_mode    TEXT NOT NULL DEFAULT 'curve', -- curve（连续曲线） / dots（离散散点，不连折线）
  change_mode   TEXT NOT NULL DEFAULT 'pct',   -- pct / abs
  color         TEXT NOT NULL,
  ctcae_term    TEXT,            -- 关联 CTCAE / COG / SIOP 条目，无则 NULL
  note          TEXT,
  ord           INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS metric_group_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  category    TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, category)
);

/* ---------- 二、核心化验与监测指标（1） ---------- */

CREATE TABLE IF NOT EXISTS lab_results (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  measured_on   TEXT,            -- YYYY-MM-DD，未知则 NULL
  care_phase    TEXT,            -- 首诊分期 / 新辅助AVD / 根治肾切除+侧腹放疗 / Regimen I / ICE强化 / 结疗孤立肾与脑MRI随访
  value         REAL,            -- 数值型测量值
  value_text    TEXT,            -- 补充文本
  unit          TEXT,
  ref_low       REAL,            -- 报告自带参考下限
  ref_high      REAL,            -- 报告自带参考上限
  method        TEXT,            -- 腹盆增强MRI / ddPCR ctDNA / 头颅增强MRI+WB-MRI / 改良Schwartz eGFR / 心脏超声GLS
  org           TEXT,            -- 检验/影像机构或「家长自录」
  report_id     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  note          TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 三、儿童肾透明细胞肉瘤（CCSK）专属临床实体（7） ---------- */

/* 1. 病理免疫组化、BCOR-ITD / YWHAE::NUTM2 分子遗传与 COG / SIOP 分期原话照录 */
CREATE TABLE IF NOT EXISTS ccsk_pathology (
  id                      INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key             TEXT NOT NULL REFERENCES subjects(profile_key),
  specimen_date           TEXT,            -- 活检或根治手术病理/分子检测报告日期
  primary_site            TEXT NOT NULL,   -- 如 右肾髓质肿块 7.2×6.0×5.8 cm / 左肾巨块 8.8×7.5 cm
  histology_text          TEXT NOT NULL,   -- 病理组织学与免疫组化原话（BCOR/Cyclin D1/WT1/PAX8/CD34/INI1）
  who_subtype_text        TEXT,            -- WHO 5th 儿童肾脏肿瘤分类病历原话（工作台绝不推算）
  molecular_genetics_text TEXT,            -- NGS/FISH 原话（如 BCOR Exon 15 ITD 96bp / t(10;17) YWHAE::NUTM2B）
  cog_siop_stage_text     TEXT,            -- COG 或 SIOP-RTSG UMBRELLA 分期病历原话（Stage I-IV）
  ln_sinus_status_text    TEXT,            -- 区域淋巴结采样枚数与肾窦血管受累原话（如 0/9 N0，肾窦小静脉受累+）
  met_baseline_text       TEXT,            -- 首诊骨显像/WB-MRI、胸部CT与头颅增强MRI基线原话
  pathology_org           TEXT,
  report_ref              TEXT,
  is_private              INTEGER NOT NULL DEFAULT 0,
  ver                     INTEGER NOT NULL DEFAULT 1,
  superseded_by           INTEGER,
  created_on              TEXT
);

/* 2. 肾床/靶病灶影像、ctDNA 液体活检与骨骼/脑实质转移防线评估记录 */
CREATE TABLE IF NOT EXISTS bone_brain_assessments (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on           TEXT NOT NULL,
  timepoint_label       TEXT NOT NULL,   -- baseline / post_op / mid_chemo / eot / fu_2m
  tumor_bed_mm          REAL,            -- 术区肾床/靶病灶最大长径（mm）
  bcor_ctdna_vaf        REAL,            -- 血浆 BCOR-ITD / YWHAE::NUTM2 ctDNA VAF（%）
  bone_brain_met_grade  INTEGER,         -- 骨骼与脑实质转移影像综合分级（0–3 离散节点）
  serum_alp             REAL,            -- 血清碱性磷酸酶（U/L）
  imaging_note_verbatim TEXT,            -- 放射科/核医学科头颅增强MRI与全身骨影像原话照录
  scan_org              TEXT,
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER,
  created_on            TEXT
);

/* 3. 根治性肾切除+淋巴结采样、Regimen I、SIOP AVD/ICE、侧腹放疗与 HDCT/ASCT 挽救历程 */
CREATE TABLE IF NOT EXISTS treatment_courses (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key      TEXT NOT NULL REFERENCES subjects(profile_key),
  course_kind      TEXT NOT NULL,     -- radical_nephrectomy_ln / cog_aren0321_regimen_i / siop_umbrella_avd_ice / flank_met_radiotherapy / relapse_ice_hdct_asct / other
  title            TEXT NOT NULL,     -- 简短标签（用于一图秀泳道）
  regimen_text     TEXT,              -- 完整方案原话
  start_date       TEXT NOT NULL,
  end_date         TEXT,              -- NULL 表示进行中
  rt_dose_gy       REAL,              -- 放疗总剂量（Gy，如 10.8 / 25.2）
  cycle_count      INTEGER,           -- 周期数或采样淋巴结枚数
  cumulative_note  TEXT,              -- 累积剂量与关键防护备注（如 多柔比星 225 mg/m²+右雷佐生、全椎体对称照射、≥7枚LN）
  status_text      TEXT,              -- 已完成 / 进行中 / 计划中 / 结疗随访中
  org              TEXT,
  note             TEXT,
  is_private       INTEGER NOT NULL DEFAULT 0,
  ver              INTEGER NOT NULL DEFAULT 1,
  superseded_by    INTEGER,
  created_on       TEXT
);

/* 4. 孤立肾四维保护日志（GFR / 肾小管失磷 / 出血性膀胱炎 / 代偿肥大与血压） */
CREATE TABLE IF NOT EXISTS solitary_kidney_logs (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on             TEXT NOT NULL,
  creatinine_umol       REAL,            -- 血清肌酐（μmol/L）
  egfr_schwartz         REAL,            -- 儿童改良 Schwartz eGFR（mL/min/1.73m²）
  cystatin_c            REAL,            -- 血清胱抑素 C（mg/L）
  uacr_level            REAL,            -- 晨尿白蛋白/肌酐比值（mg/g）
  serum_phosphorus      REAL,            -- 血清无机磷（mmol/L）
  hematuria_grade       INTEGER,         -- CTCAE 出血性膀胱炎与血尿分级（0–3 离散节点）
  contra_kidney_len_mm  REAL,            -- 对侧健存孤立肾超声长径（mm）
  sbp_percentile        REAL,            -- 同龄同身高收缩压百分位数（P%）
  nephro_guard_note     TEXT,            -- 美司钠水化、禁用 NSAIDs 及代偿肥大随访原话
  org                   TEXT,
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER
);

/* 5. 多柔比星心脏远期毒性防线日志 */
CREATE TABLE IF NOT EXISTS dox_cardiac_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on            TEXT NOT NULL,
  echo_lvef_pct        REAL,            -- 左室射血分数 LVEF（%）
  echo_gls_pct         REAL,            -- 左室整体纵向应变绝对值 GLS（%）
  nt_probnp_pgml       REAL,            -- 血清 NT-proBNP（pg/mL）
  dox_cumulative_mgm2  REAL,            -- 多柔比星累计剂量（mg/m²）
  dexrazoxane_note     TEXT,            -- 右雷佐生（10:1）护心联用记录
  org                  TEXT,
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* 6. 强化化疗骨髓耐受与长春新碱周围神经毒性日志 */
CREATE TABLE IF NOT EXISTS chemo_vcr_tolerance_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on          TEXT NOT NULL,
  regimen_cycle_text   TEXT,            -- 当前周期（如 Regimen I CE W6 / ICE C3 / 结疗后2月）
  anc_val              REAL,            -- 中性粒细胞 ANC（×10⁹/L）
  plt_val              REAL,            -- 血小板 PLT（×10⁹/L）
  hb_val               REAL,            -- 血红蛋白 Hb（g/L）
  vcr_neuro_grade      INTEGER,         -- 长春新碱周围神经毒性 CTCAE 分级（0–3 离散节点）
  neuro_pjp_note       TEXT,            -- 禁联三唑类抗真菌药、AFO 支具康复、SMZ-TMP 防 PJP 原话
  org                  TEXT,
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* 7. 儿童体格生长、侧腹放疗脊柱对称性与返园康复日志 */
CREATE TABLE IF NOT EXISTS growth_spine_rehab_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on            TEXT NOT NULL,
  height_cm            REAL,            -- 实测身高（cm）
  height_sds           REAL,            -- 身高标准差积分（SD）
  bmi_sds              REAL,            -- BMI 标准差积分（SD）
  lansky_score         INTEGER,         -- Lansky 儿童游戏体能评分（0–100）
  spine_symmetry_note  TEXT,            -- 侧腹部放疗全椎体对称照射与脊柱 Adams 试验/X 线记录
  solitary_sport_note  TEXT,            -- 孤立肾非接触运动安全与返园照护要点
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* ---------- 四、私密感受、复诊准备与临床试验（4） ---------- */

CREATE TABLE IF NOT EXISTS feelings_logs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  kind          TEXT NOT NULL,   -- feel / brain_mri_anxiety / kidney_worry / family
  noted_on      TEXT NOT NULL,
  topic         TEXT,            -- 复查头颅MRI前焦虑 / 孤立肾用药禁忌担忧 / 长春新碱步态恢复期照护 / 家长压力
  body          TEXT NOT NULL,
  author        TEXT,            -- 家长 / 患儿自述
  is_private    INTEGER NOT NULL DEFAULT 1,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS visit_prep_items (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL REFERENCES subjects(profile_key),
  item_kind           TEXT NOT NULL, -- question / checklist / reminder
  content             TEXT NOT NULL,
  source_ref          TEXT,          -- 来源说明（如 头颅增强MRI随访周期 / 孤立肾UACR与血压 / 脊柱对称正侧位片）
  selected_for_export INTEGER NOT NULL DEFAULT 1,
  added_on            TEXT,
  answered_on         TEXT,          -- NULL = 待问
  is_private          INTEGER NOT NULL DEFAULT 0,
  ver                 INTEGER NOT NULL DEFAULT 1,
  superseded_by       INTEGER
);

CREATE TABLE IF NOT EXISTS trials_matches (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key       TEXT NOT NULL REFERENCES subjects(profile_key),
  nct_id            TEXT NOT NULL,
  record_id         TEXT NOT NULL,
  snapshot_date     TEXT NOT NULL,
  tier_label        TEXT NOT NULL, -- 字段都对得上 / 部分对得上 / 需补充信息 / 硬性条件不满足
  matched_count     INTEGER NOT NULL DEFAULT 0,
  checked_count     INTEGER NOT NULL DEFAULT 0,
  unknown_count     INTEGER NOT NULL DEFAULT 0,
  evidence_json     TEXT,
  status_note       TEXT NOT NULL DEFAULT '登记状态，未核实',
  is_saved          INTEGER NOT NULL DEFAULT 0,
  user_track_state  TEXT,          -- 在跟 / 准备问 / 已归档
  saved_on          TEXT,
  note              TEXT,
  UNIQUE (profile_key, nct_id)
);

CREATE TABLE IF NOT EXISTS viewpoints (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  scope         TEXT,
  body          TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 五、资料档案、用药、医院与导入闭环（9） ---------- */

CREATE TABLE IF NOT EXISTS reports (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  report_key    TEXT,
  title         TEXT NOT NULL,
  kind          TEXT,            -- 病理与BCOR/YWHAE分子分型 / 骨显像与头颅增强MRI / 孤立肾功能与超声 / 心脏超声GLS
  reported_on   TEXT,
  source_state  TEXT,            -- 原件已登记 / 官方入口 / 未取得原件 / 仅题录
  key_finding   TEXT,            -- 报告原话摘录
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS hospitals (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  dept          TEXT,
  contact       TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS documents (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  doc_type      TEXT,
  doc_date      TEXT,
  state         TEXT,            -- 已登记 / 已核对 / 待核对
  file_path     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS meds (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  schedule_text TEXT,            -- 处方医嘱原文照录
  since_on      TEXT,
  note          TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS profile_facts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  fact_key      TEXT NOT NULL,
  fact_value    TEXT NOT NULL,
  fact_date     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  UNIQUE (profile_key, fact_key, ver)
);

CREATE TABLE IF NOT EXISTS import_batches (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  imported_on   TEXT,
  source_desc   TEXT,
  status        TEXT             -- pending / partial / done / failed
);

CREATE TABLE IF NOT EXISTS import_candidates (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  target_table  TEXT NOT NULL,
  payload       TEXT NOT NULL,
  in_use        INTEGER NOT NULL DEFAULT 0,
  is_private    INTEGER NOT NULL DEFAULT 0,
  review_note   TEXT
);

CREATE TABLE IF NOT EXISTS import_conflicts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  candidate_id  INTEGER REFERENCES import_candidates(id),
  conflict_kind TEXT,            -- duplicate / unit_mismatch / method_mismatch
  detail        TEXT,
  resolved_on   TEXT
);

CREATE TABLE IF NOT EXISTS app_setting (
  key        TEXT PRIMARY KEY,
  value      TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

/* ---------- 六、查询索引 ---------- */

CREATE INDEX IF NOT EXISTS idx_lab_profile_metric ON lab_results(profile_key, metric_key, measured_on);
CREATE INDEX IF NOT EXISTS idx_ccsk_pathology_profile ON ccsk_pathology(profile_key, specimen_date);
CREATE INDEX IF NOT EXISTS idx_bone_brain_profile ON bone_brain_assessments(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_treatments_profile ON treatment_courses(profile_key, start_date);
CREATE INDEX IF NOT EXISTS idx_solitary_kidney_profile ON solitary_kidney_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_dox_cardiac_profile ON dox_cardiac_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_chemo_vcr_profile ON chemo_vcr_tolerance_logs(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_growth_spine_profile ON growth_spine_rehab_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_feelings_profile ON feelings_logs(profile_key, noted_on, is_private);
CREATE INDEX IF NOT EXISTS idx_visits_profile ON visit_prep_items(profile_key, added_on);
CREATE INDEX IF NOT EXISTS idx_trials_profile ON trials_matches(profile_key, is_saved);
