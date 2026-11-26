# 小清肾宝 CcskPal · 儿童肾透明细胞肉瘤专业医学架构简报（CCSK-DOMAIN-SPEC）

> **工作台定位**：罕见病 #14 肾透明细胞肉瘤（Clear Cell Sarcoma of the Kidney, **CCSK**，`ccsk-workbench`，**小清肾宝 CcskPal**）
> **诚实声明**：**0 患儿/家长访谈 · 0 临床审核**。本工作台所含 WHO 5th 儿童肾脏肿瘤病理与分子分类（`BCOR-ITD` / `YWHAE::NUTM2B/E`）、COG AREN0321 / NWTS-5 与 SIOP-RTSG UMBRELLA 分期系统、侧腹部放疗与强化化疗随访指标、骨骼与远期脑实质复发防线、孤立肾终身保护及临床试验快照仅用于患儿家庭复诊资料整理与医患沟通准备；**所有临床试验登记状态均标注「未核实」，不代表入组资格或疗效预测，请以官方登记页及主诊儿童肿瘤外科/儿童血液肿瘤专科医生评估为准**。

---

## 1. 硬性工程与命名空间契约（供 `@ccsk-builder` 与 `@ccsk-auditor` 对齐）

- `API_PREFIX = 'ccsk'`
- `PLUGIN_ID = 'ccsk-main'`
- `DB_FILE = 'ccsk_workbench.sqlite'`
- 前端全局命名空间：`window.CCSK_APP`
- 临床试验粗筛全局导出：`globalThis.TRIAL_MATCH`（同时兼容 `TRIAL_MATCH.score(facts, prefs)` 与 `TRIAL_MATCH.score(TRIAL_MATCH.items(facts, prefs))`）
- 路由入口：`dsh/index.js` 注册 `'/ccsk'` 与 `'/api/ccsk'`，`src/client.js` 中 `UI_ENTRY = '/ccsk/'`（并同步编译 `lib/client.js`）
- 门禁首两项：`package.json` 的 `check` 首两项必为 `node scripts/check-frontend-syntax.mjs . && node scripts/check-css-classes.mjs .`
- 视觉与图表刚性红线：
  1. `public/style.css` 保留 `UI-COMPAT-BEGIN...END`，显式声明 `.flip-front { transform: rotateY(0deg); backface-visibility: hidden; -webkit-backface-visibility: hidden; }` 与 `.flip-back { transform: rotateY(180deg); backface-visibility: hidden; -webkit-backface-visibility: hidden; background: var(--accent-soft); }`，彻底杜绝 3D 翻转正反面透叠或镜像文字；
  2. 一图秀 SVG 必须保留 `padR >= 168` 且取消末端标签过短截断，确保右侧末端标签完整无裁切、无重叠；
  3. 离散等级指标（`BONE_BRAIN_MET_GRADE`、`HEMATURIA_GRADE`、`VCR_NEURO_GRADE`）必须配置 `chartMode: 'dots'` 与 `discrete: true`（只画圆点不连折线）；
  4. `scripts/capture-shots.mjs` 点击翻转卡片后等待 `>= 750ms` 再截图。

---

## 2. 肾透明细胞肉瘤（CCSK）核心疾病谱、分子机制与分期规范

肾透明细胞肉瘤（Clear Cell Sarcoma of the Kidney, **CCSK**）是儿童期**仅次于肾母细胞瘤（Wilms 瘤）的第二常见原发性肾脏恶性肿瘤**，占全部儿童肾脏恶性肿瘤的 **3%–5%**。好发年龄为 **1.5–4 岁**（中位发病年龄约 24–36 个月，`<6 个月` 小婴儿与成人罕见），男女比例约 **2 : 1**，几乎 **100% 为单侧肾髓质起源肿块**（无双侧同时原发倾向，亦不伴 `WT1` 相关的 WAGR / Denys-Drash 或 Beckwith-Wiedemann 综合征）。因其在早期研究（Marsden et al., 1978）中表现出极其突出的中轴骨与颅骨转移嗜性，曾被命名为**「儿童骨转移性肾肿瘤（Bone-metastasizing renal tumor of childhood）」**；而在现代含多柔比星（Doxorubicin）强化方案显著控制骨转移后，**远期脑实质复发（Late Brain Parenchymal Relapse）** 成为当代 CCSK 最核心的随访防线。

### 2.1 两大互斥核心驱动分子亚型与罕见变异（WHO 5th 分子病理金标准）

CCSK 属于基因组拷贝数高度稳定（二倍体为主、极少 `TP53` 突变或复杂非整倍体）、由**单一表观遗传重塑驱动基因事件**主导的肉瘤，两大核心驱动变异呈严格互斥关系：

| 分子亚型 | 检出比例 | 染色体定位与分子结构机制 | 下游致癌通路与临床病理特征 |
|---|---:|---|---|
| **`BCOR` 外显子 15 内部串联重复（`BCOR-ITD`）** | **85%–90%** | 位于 **`Xp11.4`** 的 `BCOR`（BCL6 Corepressor）基因**第 15 号外显子（Exon 15）编码的 PCGF1 结合结构域（PUFD）内发生框内内部串联重复（In-frame Internal Tandem Duplication，长度通常为 84–114 bp / 28–38 个氨基酸）** | 破坏非经典多梳抑制复合物 **PRC1.1**（`BCOR–PCGF1–KDM2B–RING1B`）的正常组装与组蛋白 `H2AK119ub1` 单泛素化表观遗传沉默，导致全基因组 CpG 岛高甲基化表型及 **`BCOR`、`CCND1`（Cyclin D1）、`NGFR`、`TLE1`、`PDGFRA`、`EGFR` 强烈转录激活**。多表现为经典索状/巢状伴「鸡爪样（Chicken-wire）」分支毛细血管网与黏液样基质；免疫组化 **`BCOR` 与 `Cyclin D1` 双弥漫强阳性**。 |
| **`YWHAE::NUTM2B/E` 融合（`t(10;17)(q22;p13)`）** | **8%–10%** | 平衡易位 **`t(10;17)(q22.3;p13.3)`**，使 `17p13.3` 的 **`YWHAE`（编码 14-3-3ε 蛋白，第 5 号外显子）** 与 `10q22.3` 的 **`NUTM2B` 或 `NUTM2E`**（旧称 `FAM22B/E`，第 2 号外显子）发生框内融合 | 与子宫高级别子宫内膜间质肉瘤（HG-ESS）共享同一驱动融合基因，转录组谱与 `BCOR-ITD` 高度趋同（同样强力上调 `CCND1` 与神经嵴发育基因），常见富于细胞型、上皮样或圆细胞样形态；**关键病理陷阱**：部分 `YWHAE::NUTM2` 亚型中 **`BCOR` 免疫组化可呈局灶弱阳性甚至阴性**，但 **`Cyclin D1` 依然弥漫强阳性**，必须依靠 **RNA-seq 二代测序或 `YWHAE` 分离探针 FISH** 避免漏诊！ |
| **罕见分子变异亚型（`BCOR::CCNB3` 等）** | **<2%–3%** | 染色体臂内倒位 **`inv(X)(p11.4p11.22)` 形成 `BCOR::CCNB3` 融合**，或极罕见 `IRX2::TERT` 重排 | 形态学与骨/软组织 `BCOR` 肉瘤重叠，IHC 表达 `BCOR+`、`CCNB3+`、`Cyclin D1+`。**鉴别警示**：若 `<6 个月` 婴儿检出 `ETV6::NTRK3` `t(12;15)` 或 `EGFR-ITD`，应诊断为**先天性中胚叶肾瘤（CMN，细胞型/混合型）**而非 CCSK！ |

---

### 2.2 组织病理形态谱与免疫组化（IHC）鉴别诊断矩阵

- **经典三联形态（Classic Pattern）**：① **索细胞（Cord cells）**——大小均一的卵圆形至短梭形细胞排列成条索或小巢，胞质淡染/透明或微空泡状，**细胞核呈特征性「毛玻璃样/光学空泡状（Optically clear / vesicular nuclei）」，染色质极其细腻均匀，核仁不明显**，核分裂象通常较少（每 10 HPF <3–5 个）；② **间隔细胞与精巧分支的「鸡爪样 / 铁丝网样（Chicken-wire / Arborizing）」薄壁毛细血管网**；③ 富含酸性黏多糖的黏液样细胞外间质。
- **九大组织学变异型（常混合存在，极易误诊为其他儿童肾肿瘤）**：黏液型（Myxoid）、硬化型（Sclerosing，胶原玻璃样变酷似骨肉瘤基质）、富于细胞型（Cellular，易误诊为胚芽型肾母细胞瘤或小圆细胞肉瘤）、上皮样小管样型（Epithelioid，假菊形团/小管样易误诊为肾母细胞瘤）、栅栏状型（Palisading / Verocay-body-like，酷似神经鞘瘤）、梭形细胞型（Spindle-cell）、席纹状型（Storiform）、血管周细胞瘤样型、**间变型（Anaplastic CCSK，约占 2%–3%，出现巨核异型、多极病理性核分裂象且常伴二次获得性 `TP53` 突变，预后较差）**。
- **核心免疫组化金标准组合**：**`BCOR(+)` + `Cyclin D1(+)` + `WT1(-)` + `CD34(瘤细胞-)` + `INI1(保留+)`**：

| 鉴别瘤种 | `BCOR`（核） | `Cyclin D1`（核） | `WT1`（核） | `PAX8` | `CD34` | `INI1 (SMARCB1)` | 决定性分子标志物 |
|---|---|---|---|---|---|---|---|
| **肾透明细胞肉瘤（CCSK）** | **弥漫强 `+`**（`YWHAE` 型可局灶 `+`/`-`） | **弥漫强 `+`（>95%）** | **`-`（阴性）** | **`-`（阴性）** | **瘤细胞 `-`**（仅勾勒鸡爪样毛细血管网内皮） | **`+`（表达保留）** | **`BCOR` Exon 15 ITD（85–90%）** 或 **`YWHAE::NUTM2B/E` `t(10;17)`（10%）** |
| **肾母细胞瘤（Wilms 瘤，胚芽/间质型）** | `-`（罕见弱灶 `+`） | 局灶 `+`（小管上皮） | **弥漫强 `+`（胚芽/上皮）** | **`+`** | `-` | `+`（保留） | `WT1`、`CTNNB1`、`AMER1 (WTX)`、`DROSHA`/`SIX1`、`1q gain`、`1p/16q LOH` |
| **肾恶性横纹肌样瘤（MRTK）** | `-` | 可弱/中 `+` | `-` | `-` | `-` | **`-`（核表达完全缺失！）** | **`SMARCB1 (INI1)`（`22q11.2`）双等位失活/缺失**（警惕横纹肌样瘤易感综合征） |
| **先天性中胚叶肾瘤（CMN，细胞型）** | `-` | `+`（部分） | `-` | `-` | `-` | `+`（保留） | **`ETV6::NTRK3` `t(12;15)`** 或 **`EGFR` 内部串联重复（`EGFR-ITD`）**（多 `<6 个月` 婴儿） |
| **原发肾尤文肉瘤 / PNET** | `-`（少部分弱 `+`） | 可 `+` | `-` | `-` | `-` | `+`（保留） | **`EWSR1::FLI1` `t(11;22)`** 或 `EWSR1::ERG`；**`CD99` 弥漫强膜阳性** + `NKX2.2+` |
| **肾孤立性纤维性肿瘤 / 硬化性上皮样纤维肉瘤** | `-` | `-` | `-` | `-` | **孤立性纤维瘤弥漫 `+`** | `+`（保留） | `NAB2::STAT6`（`STAT6` 核阳性）或 `EWSR1::CREB3L1`（`MUC4+`） |

---

### 2.3 COG（AREN03B2 / AREN0321）与 SIOP-RTSG UMBRELLA 2016 分期标准（含淋巴结采样枚数与肾窦血管受累法定原话）

北美儿童肿瘤协作组（**COG**：原则上先直接行开腹根治性肾切除术+区域淋巴结采样，术后病理分期）与国际儿科肿瘤学会肾肿瘤研究组（**SIOP-RTSG UMBRELLA 2016**：`≥6 个月` 患儿原则上先给予 4–6 周术前化疗缩瘤并降低术中破裂率，再行延期根治性肾切除术，术后病理一律将 **CCSK 列为高危组织学亚型 High-Risk Histology**）的核心分期定义与外科病理红线如下：

| 分期 | COG 手术-病理分期标准（初治直接手术体系） | SIOP-RTSG UMBRELLA 2016 术前化疗后分期标准 | 淋巴结采样枚数与肾窦血管/软组织受累法定原话 |
|---|---|---|---|
| **Stage I（I 期）** | • 肿瘤完全局限于肾实质内并**完整切除（`R0`）**；<br>• 肾被膜完整，术前**未行任何穿刺活检**，术前及术中无肿瘤破裂或播散；<br>• **肾窦血管（静脉及淋巴管）未受侵犯**；<br>• 所有手术切缘均无肿瘤细胞，且采样区域淋巴结组织学均为阴性（`N0`）。 | • 肿瘤局限于肾脏内（或位于肾周假包膜内）并**完整切除（`R0`）**；<br>• 肾被膜及假包膜外表面无活体或坏死肿瘤突破；<br>• **肾窦血管无肿瘤侵犯**（肾窦软组织微灶浸润但距切缘安全且无脉管受累者仍可定为 Stage I）；<br>• 肾门、输尿管及大血管切缘均阴性，区域淋巴结阴性（`N0`）。 | **【肾窦血管与软组织受累原话】**：<br>• 病理取材必须对**肾窦（Renal Sinus）**进行充分连续包埋切片（至少每厘米肾窦界面取 1–2 块，小标本全埋）；<br>• **只要镜下见到肾窦内静脉或淋巴管腔内存在肿瘤细胞（`Renal sinus vascular/lymphatic invasion positive`），无论被膜是否完整、切缘是否阴性，绝不可定为 Stage I，一律至少升为 Stage II！**<br>• 肿瘤突破肾被膜进入肾周脂肪或广泛浸润肾窦软组织达肾门平面（切缘阴性 `R0`），亦定为 **Stage II**。 |
| **Stage II（II 期）** | • 肿瘤已超越肾实质边界（穿透肾被膜浸润肾周脂肪组织，或**侵犯肾窦血管/淋巴管或广泛侵犯肾窦软组织**，或肾静脉/下腔静脉癌栓随肾脏整块完整取出且血管断端切缘阴性），**且已被肉眼与镜下完全切除（`R0`）**；<br>• **术前未做经皮穿刺活检**，无术前或术中破裂溢漏；<br>• 区域淋巴结采样全部阴性（`N0`）。 | • 活体肿瘤穿透肾被膜/假包膜浸润肾周脂肪或肾上腺，或**侵犯肾窦血管/淋巴管或显著浸润肾窦软组织（切缘阴性 `R0`）**，或累及肾外肾静脉/下腔静脉但整块完整切除且切缘阴性；<br>• 区域淋巴结阴性（`N0`）。<br>*(注：SIOP 体系下，术前经腹膜后途径同轴粗针穿刺活检**不自动升为 III 期**！)* | **【区域淋巴结采样法定枚数原话】**：<br>• 肾透明细胞肉瘤约 **20%–29%** 在首诊时即存在区域淋巴结转移（远高于普通肾母细胞瘤的 ~15%）；<br>• **外科铁律**：根治性肾切除术**严禁仅凭肉眼触摸淋巴结不大而漏采淋巴结（`Nx`）**！必须常规系统采样**同侧肾门（Hilar）及腹主动脉旁（左侧）/下腔静脉旁及腔主间（右侧）区域淋巴结**；<br>• **SIOP-RTSG UMBRELLA 与现代儿童肾肿瘤外科质控明确推荐：至少采样 `≥7 枚` 区域淋巴结（Target ≥7 regional lymph nodes sampled）** 以最大限度消除隐匿性微转移导致的假性低分期（Understaging）；COG AREN0321 中**仅对「经中心病理复核 + 区域淋巴结已规范采样证实阴性（`N0`）」的纯粹 Stage I 患儿**允许豁免腹部放疗，若未采样淋巴结（`Nx`）则失去免放疗资格！ |
| **Stage III（III 期）** | 局限于腹盆腔内的非血行残余病变，满足以下**任一条**：<br>1. **腹盆腔区域淋巴结病理阳性（`N+`，哪怕仅 1 枚微转移）**；<br>2. **术前接受过任何经皮细针或粗针穿刺活检（COG 硬性升期规则！）**；<br>3. 术前自发破裂，或术中包膜破裂、肿瘤切破导致腹膜后/腹腔肿瘤溢漏（Spill）；<br>4. **显微镜下或肉眼手术切缘阳性（`R1 / R2`）**，或下腔静脉癌栓分块取出/血管壁切缘残留；<br>5. 腹膜表面种植灶，或因包绕重要脏器大血管无法一期完整切除。 | 满足以下**任一条**：<br>1. **手术切缘镜下或肉眼阳性（`R1 / R2`）**（含活体肿瘤或术前化疗后坏死肿瘤达切缘）；<br>2. **腹腔/腹膜后区域淋巴结阳性（`N+`，含活体瘤细胞或化疗后坏死性淋巴结转移灶）**；<br>3. 术前或术中肿瘤破裂（影像或肉眼确认腹腔/腹膜后血性积液播散）；<br>4. 肾静脉/下腔静脉癌栓在横断面切断处存在肿瘤或分块钳取；<br>5. 术前开腹楔形切取活检（注：经侧后腹膜同轴空芯针穿刺 Tru-cut **不升 III 期**）。 | 任何 **Stage III**（及 COG 下的 **Stage II**）均需在术后第 7–14 天内衔接**同侧侧腹部（Flank）或全腹（若弥漫腹腔破裂污染）放疗 `10.8 Gy / 6 f`（单次 `1.8 Gy`）**；若存在肉眼残余病灶（`R2`）或未切除肿大阳性淋巴结，需对残余靶区局部推量（Boost `10.8 Gy`，总剂量约 `21.6 Gy`）。 |
| **Stage IV（IV 期）** | 存在**血行远处转移**——最常见为**骨骼转移（颅骨、椎体、骨盆、股骨/肋骨）、肺实质/胸膜转移、脑实质转移、肝转移**，或**腹盆腔以外的远处淋巴结转移**（如纵隔、锁骨上淋巴结）。 | 存在**血行远处转移**（骨、肺、脑、肝等）或腹盆腔以外远处淋巴结转移。 | **CCSK 首诊分期必查四件套（严禁照搬肾母细胞瘤漏查骨和脑！）**：<br>① 腹部+盆腔增强 CT/MRI（评估下腔静脉癌栓与对侧健肾）；<br>② 胸部平扫/增强螺旋 CT（排查肺微结节）；<br>③ **全身骨骼评估（⁹⁹ᵐTc-MDP 全身骨显像，或全身弥散 MRI [WB-MRI] / ¹⁸F-FDG PET-CT）**；<br>④ **头颅平扫+增强 MRI（排查基线隐匿性脑实质转移！）**。 |

---

### 2.4 特征性转移谱与「远期脑实质复发」核心警戒线

1. **骨骼嗜性转移谱（Axial & Appendicular Skeleton）**：CCSK 骨转移在 X 线/CT 上多表现为溶骨性或溶骨-成骨混合性破坏伴软组织肿块，最常累及**中轴骨（胸腰椎椎体、骨盆髂骨/坐骨、肋骨）**、**颅骨穹窿及眼眶骨**以及**长骨近端干骺端（股骨近端、肱骨近端）**。与普通骨显像相比，**全身 MRI（WB-MRI）或 ¹⁸F-FDG PET-CT** 对骨髓腔早期微浸润（尚未引起皮质成骨反应前）灵敏度更高。
2. **肺与肝转移**：肺实质结节是除骨与脑外最常见的转移部位，首诊及随访期需定期复查低剂量胸部 CT。
3. **远期脑实质复发（Late Brain Parenchymal Relapse —— 现代 CCSK 头号复发部位）**：
   - 在 NWTS-3/4/5 与 SIOP 协作组引入多柔比星（Doxorubicin）及环磷酰胺/依托泊苷（Regimen I）后，CCSK 5 年总生存率（OS）从早期的 `<40%` 跃升至 **85%–90%**（Stage I 达 **95%–98%**，Stage II–III 约 **85%–90%**，Stage IV 约 **50%–65%**），全身骨转移率大幅下降。
   - 但由于血脑屏障对多柔比星、长春新碱及大分子药物的天然阻隔（Sanctuary site），**脑实质复发（大脑半球皮层下及小脑半球单发或多发实性/囊实性强化肿块，而非软脑膜弥漫播散）跃升为当代 CCSK 排名第一的复发部位（占全部复发病例的 40%–55%！）**。
   - **迟发性特征**：CCSK 复发中位时间约为初诊后 **17–26 个月**，但约 **20%–30% 的复发发生在初诊 3 年以后，甚至迟至结疗后 5–8 年以上**！因此，随访工作台必须将**每 6 个月一次的头颅增强 MRI（至少持续至结疗后 3–5 年）**以及清晨头痛、喷射性呕吐、步态不稳、斜视或局灶抽搐的家庭预警置于最高优先级。

---

## 3. 九大随访指标分组架构（含 5 点趋势示例数据与离散散点示例）

为全面覆盖 CCSK 患儿从根治性肾切除术后瘤床与血浆 `BCOR-ITD` / `YWHAE::NUTM2` 液体活检追踪、骨骼与脑实质转移防线、**单侧肾切除后孤立健肾终身滤过/肾小管/代偿肥大/肾性高血压四维保护**，到多柔比星心脏应变、强化化疗骨髓抑制、长春新碱周围神经毒性与侧腹部放疗后脊柱对称生长的全周期管理，本架构严格定义 **9 大医学随访指标分组（共 21 项明细指标）**。

> **工程映射说明（供 `@ccsk-builder` 实现 `METRIC_GROUPS` 与 `METRIC_DEFS`）**：
> - Builder 必须在 `prototypes/v0.1/demo-data.js`、`public/app.js` 与 `lib/db.mjs` 中严格对齐下方 **9 大分组** 与 **21 个指标 Key**。
> - 其中 **分组 2（`BONE_BRAIN_MET_GRADE` 骨骼与脑实质转移影像分级 0–3 级）**、**分组 4（`HEMATURIA_GRADE` 出血性膀胱炎与血尿分级 0–3 级）** 与 **分组 8（`VCR_NEURO_GRADE` 长春新碱周围神经毒性 CTCAE 分级 0–3 级）** 必须设为离散散点模式（**`chartMode: 'dots'`, `discrete: true`**），其余 18 项连续定量指标设为 `chartMode: 'curve'`。

### 3.1 九大随访指标分组总览表

| 分组序号 | 分组 Key (`category`) | 分组中文名称 (`catTitle`) | 核心指标键 (`key`) | 指标中文名 (`title`) | 英文缩写 | 单位 | 参考范围 / 临床判读阈值 | 图表模式 (`chartMode`) |
|---:|---|---|---|---|---|---|---|---|
| **组 1** | `tumor_bed_molecular` | 肾床/转移灶影像与分子负荷 | `TUMOR_BED_DIAM`<br>`BCOR_CTDNA_VAF` | 术区肾床/靶病灶最大长径<br>血浆 `BCOR-ITD`/`YWHAE` ctDNA 变异丰度 | Bed Diam<br>BCOR ctDNA | `mm`<br>`%` | **肾床长径**：R0 根治性肾切除术后目标持续 `0.0 mm`（出现 `≥5–10 mm` 新发强化软组织结节需高度警惕局部复发）；**`BCOR_CTDNA_VAF`**：术后与强化化疗 2 周期内目标清零（`<0.01%`），随访期由阴转阳可比影像提前数月预警脑/骨微复发 | `curve` |
| **组 2** | `bone_brain_defense` | 骨骼与脑实质转移防线 | `BONE_BRAIN_MET_GRADE`<br>`SERUM_ALP` | 骨骼与脑实质转移影像综合分级<br>血清碱性磷酸酶 | Bone/Brain Grade<br>ALP | `级` (0–3)<br>`U/L` | **`BONE_BRAIN_MET_GRADE`（离散 0–3 级）**：`0 级` 全身骨/WB-MRI/PET 与头颅增强 MRI 均阴性 · `1 级` 非特异骨硬化修复影/待定微灶 · `2 级` 寡转移病灶治疗响应缓解中 · `3 级` 新发/进展溶骨破坏或脑实质强化转移灶；**血清 ALP**：1–12 岁儿童生理生长期参考 `140–420 U/L`，异常暴增需结合 GGT 鉴别溶骨/成骨转移与药物肝胆反应 | **`dots`（`BONE_BRAIN_MET_GRADE` 离散散点）**<br>`curve`（`SERUM_ALP`） |
| **组 3** | `solitary_kidney_gfr` | 孤立肾小球滤过功能 | `SERUM_CREATININE`<br>`EGFR_SCHWARTZ`<br>`CYSTATIN_C` | 血清肌酐（酶法）<br>儿童改良 Schwartz 估算肾小球滤过率<br>血清胱抑素 C | SCr<br>eGFR<br>CysC | `μmol/L`<br>`mL/min/1.73m²`<br>`mg/L` | **血肌酐**：幼儿参考 `18–45 μmol/L`，学龄儿童 `25–60 μmol/L`；**Schwartz eGFR**（`36.5 × 身高cm / SCr[μmol/L]`）：孤立肾理想值 `≥90 mL/min/1.73m²`（`60–89` 轻度储备下降需严禁肾毒性药物 NSAIDs/氨基糖苷类/高渗造影剂，`<60` 入 CKD G3 需减量化疗）；**胱抑素 C**：`0.55–1.05 mg/L`（不受化疗消瘦肌肉减少影响） | `curve` |
| **组 4** | `tubular_proteinuria` | 环磷酰胺/异环磷酰胺肾小管与蛋白尿监测 | `UACR_LEVEL`<br>`SERUM_PHOSPHORUS`<br>`HEMATURIA_GRADE` | 晨尿白蛋白/肌酐比值<br>血清无机磷（近端肾小管重吸收）<br>出血性膀胱炎与血尿 CTCAE 分级 | UACR<br>Phos (P)<br>Hematuria | `mg/g`<br>`mmol/L`<br>`级` (0–3) | **UACR**：正常 `<30 mg/g`（`≥30 mg/g` 为孤立肾高滤过微量白蛋白尿早期预警，持续升高需小儿肾内科启用普利/沙坦类护肾）；**血磷**：儿童参考 `1.20–2.10 mmol/L`（异环磷酰胺/卡铂损伤近端肾小管致肾性失磷 `<1.0 mmol/L` 伴低钾酸中毒/Fanconi 综合征）；**`HEMATURIA_GRADE`（离散 0–3 级）**：`0 级` 无血尿 · `1 级` 无症状镜下血尿 · `2 级` 肉眼血尿伴尿痛（需美司钠+大水化）· `3 级` 血凝块梗阻/需输血冲洗 | `curve`（`UACR_LEVEL` / `SERUM_PHOSPHORUS`）<br>**`dots`（`HEMATURIA_GRADE` 离散散点）** |
| **组 5** | `solitary_kidney_bp` | 孤立肾代偿肥大与血压监控 | `CONTRA_KIDNEY_LEN`<br>`SBP_PERCENTILE` | 对侧健存孤立肾超声长径<br>同龄同身高收缩压百分位数 | Kidney Len<br>SBP %ile | `mm`<br>`P%` | **对侧健肾长径**：单侧肾切除术后 3–12 个月健存孤立肾呈良性代偿性肥大（如 3 岁约 `70–78 mm`、5 岁约 `78–88 mm`），若生长停滞或皮髓质分界模糊提示对侧放射性/药物性肾损伤；**收缩压百分位**：正常 `<90 P%`（`90–94 P%` 血压偏高，`≥95 P%` 确诊儿童肾性高血压，孤立肾终身控盐并每年测血压） | `curve` |
| **组 6** | `dox_cardiac_guard` | 多柔比星心脏远期毒性防线 | `ECHO_LVEF`<br>`ECHO_GLS`<br>`NT_PROBNP` | 超声心动图左室射血分数<br>左室整体纵向应变绝对值<br>N 末端脑钠肽前体 | LVEF<br>GLS<br>NT-proBNP | `%`<br>`%`<br>`pg/mL` | **LVEF**：正常 `≥55%–60%`（`<50%` 或较基线下降 `≥10%` 暂停多柔比星）；**GLS 绝对值**：正常 `≥18.0%–20.0%`（相对下降 `>15%` 提示亚临床心肌损伤）；**NT-proBNP**：儿童参考 `<125–160 pg/mL`。Regimen I 多柔比星累积 `225 mg/m²`（SIOP UMBRELLA 达 `250–300 mg/m²`），婴幼儿强烈推荐联用**右雷佐生（Dexrazoxane，10:1 剂量比）**护心 | `curve` |
| **组 7** | `hematology_tolerance` | 血液学与强化化疗耐受 | `ANC`<br>`PLT`<br>`HB` | 中性粒细胞绝对值<br>血小板计数<br>血红蛋白浓度 | ANC<br>PLT<br>Hb | `×10⁹/L`<br>`×10⁹/L`<br>`g/L` | **ANC**：参考 `1.50–6.50 ×10⁹/L`（Regimen I 环磷酰胺+依托泊苷或 ICE 后常出现 `<0.5 ×10⁹/L` IV 度粒缺，需 PEG-rhG-CSF 支持与复方新诺明每周 3 天防 PJP；进入下一大周期要求 `ANC ≥0.75–1.0 ×10⁹/L` 且 `PLT ≥75–100 ×10⁹/L`）；**Hb**：侧腹部放疗期建议维持 `≥100 g/L` | `curve` |
| **组 8** | `vcr_rt_neuro` | 长春新碱周围神经与放疗毒性 | `VCR_NEURO_GRADE` | 长春新碱周围神经毒性 CTCAE 分级 | VCR Neuro | `级` (0–3) | **`VCR_NEURO_GRADE`（离散 0–3 级）**：`0 级` 反射与步态正常 · `1 级` 跟腱反射减弱/轻度指趾麻木或轻度便秘（继续原量+乳果糖通便）· `2 级` 足背屈无力/跨阈步态、扣纽扣困难、下颌痛或麻痹性肠梗阻腹胀（需佩戴踝足矫形器 AFO 康复或阶梯减量）· `3 级` 重度足下垂无法独行、声带麻痹或重度肠梗阻（暂停 VCR，排查 `CEP72` 高敏基因型及禁联唑类抗真菌药！） | **`dots`（`VCR_NEURO_GRADE` 离散散点）** |
| **组 9** | `growth_spine_qol` | 儿童体格生长与脊柱对称性 | `HEIGHT_SDS`<br>`BMI_SDS`<br>`LANSKY_SCORE` | 身高年龄标准差积分<br>体重指数年龄标准差积分<br>Lansky 儿童游戏体能评分 | Height SDS<br>BMI SDS<br>Lansky | `SD`<br>`SD`<br>`分` (0–100) | **身高 SDS / BMI SDS**：正常 `-2.00 ~ +2.00 SD`（接受侧腹部 `10.8 Gy` 放疗患儿必须采用全椎体对称均质照射防止单侧骨骺生长抑制所致脊柱侧弯，青春期快速生长期每年拍全脊柱正侧位片）；**Lansky 评分**：`90–100 分` 正常入园/上学，孤立肾终身佩戴医疗警示卡并禁高冲撞对抗运动 | `curve` |

---

### 3.2 九大分组核心指标临床意义与 5 点纵向趋势 / 离散散点完整示例数据

以下提供每组全部 21 项指标的医学释义与双演示患儿档案的 **5 个标准随访时间点** 完整临床质感数据，供 `@ccsk-builder` 直接写入 `lib/db.mjs` SQLite 种子与 `prototypes/v0.1/demo-data.js`。

#### 分组 1：肾床/转移灶影像与分子负荷（`tumor_bed_molecular`）
- **核心指标**：`TUMOR_BED_DIAM`（腹部增强 MRI/CT 或高频超声测量的术区肾床/原发靶病灶最大长径，`mm`，`chartMode: 'curve'`）、`BCOR_CTDNA_VAF`（外周血浆特异性 `BCOR-ITD` 断裂重排或 `YWHAE::NUTM2` 融合序列高敏 ddPCR/靶向 NGS 循环肿瘤 DNA 变异等位基因丰度，`%`，`chartMode: 'curve'`）。
- **临床意义**：
  - CCSK 具有唯一且高度特异的体细胞结构变异（`BCOR` 外显子 15 特定串联重复断点或 `YWHAE::NUTM2` 染色体易位断点），正常人体细胞背景噪声为绝对 `0`（无克隆性造血干扰），是儿童实体瘤中**最理想的个体化血浆 ctDNA 微小残留病（MRD）分子标志物**！
  - 根治性肾切除术后（`R0`）肾床长径应归零（`0.0 mm`），血浆 `BCOR_CTDNA_VAF` 在术后联合前 6 周化疗后应彻底转阴（`<0.01%`）；若随访期血浆 ctDNA 复阳，需立即加做**头颅增强 MRI + 全身 WB-MRI / PET-CT** 捕捉亚临床脑实质或骨髓微复发。
- **5 点趋势示例数据**：
  - **档案 A（林沐阳 · 2 岁 8 个月男童 · 右肾经典型 CCSK，`BCOR-ITD` 96 bp 重复阳性，COG Stage II `N0 [0/9]`，一期 R0 右肾切除 + 侧腹部 `10.8 Gy` 放疗 + Regimen I 24 周）**：
    - `2026-03-12`（术前诊断/术后第 3 天分子基线，右肾原发瘤体 72 mm 已完整切除 R0，术区肾床无残余）：`TUMOR_BED_DIAM = 0.0 mm` · `BCOR_CTDNA_VAF = 6.40 %`（围术期血浆基线 `BCOR-ITD` 阳性）
    - `2026-05-06`（Regimen I 第 6 周 + 右侧腹部 10.8 Gy 放疗完成后）：`TUMOR_BED_DIAM = 0.0 mm` · `BCOR_CTDNA_VAF = 0.18 %`（快速下降 >97%）
    - `2026-07-10`（Regimen I 第 15 周中期影像与液体活检）：`TUMOR_BED_DIAM = 0.0 mm` · `BCOR_CTDNA_VAF = 0.00 %`（`<0.01%` 分子学彻底转阴）
    - `2026-09-18`（Regimen I 24 周全疗程结疗评估）：`TUMOR_BED_DIAM = 0.0 mm` · `BCOR_CTDNA_VAF = 0.00 %`
    - `2026-11-20`（结疗后 2 个月复查腹盆腔增强 MRI + 血浆 ctDNA）：`TUMOR_BED_DIAM = 0.0 mm` · `BCOR_CTDNA_VAF = 0.00 %`（持续无病分子缓解）
  - **档案 B（沈知夏 · 4 岁 6 个月女童 · 左肾 `YWHAE::NUTM2B` `t(10;17)` 融合阳性 CCSK，SIOP UMBRELLA Stage IV 合并左髂骨孤立溶骨转移，术前 6 周 AVD 新辅助缩瘤 → 延期 R0 左肾切除 + 术后 34 周 ICE/CVD 强化 + 侧腹 `10.8 Gy` 及左髂骨 `25.2 Gy` 放疗）**：
    - `2026-02-15`（首诊同轴穿刺活检基线，左肾原发肿块 88.0 mm + 左髂骨 16 mm 孤立转移）：`TUMOR_BED_DIAM = 88.0 mm` · `BCOR_CTDNA_VAF = 11.20 %`（血浆 `YWHAE::NUTM2B` 融合 ctDNA 丰度）
    - `2026-04-08`（6 周 AVD 新辅助缩瘤至 52 mm 后完成延期 R0 左肾切除+11 枚淋巴结清扫术后）：`TUMOR_BED_DIAM = 0.0 mm`（左肾床无残余）· `BCOR_CTDNA_VAF = 0.85 %`
    - `2026-06-22`（术后 ICE/CVD 强化第 12 周 + 左腹及左髂骨局部放疗完成后）：`TUMOR_BED_DIAM = 0.0 mm` · `BCOR_CTDNA_VAF = 0.04 %`
    - `2026-09-10`（术后强化第 24 周复评）：`TUMOR_BED_DIAM = 0.0 mm` · `BCOR_CTDNA_VAF = 0.00 %`（分子清零）
    - `2026-11-22`（34 周全疗程结疗全面复评）：`TUMOR_BED_DIAM = 0.0 mm` · `BCOR_CTDNA_VAF = 0.00 %`（影像与液体活检双完全缓解 CR）

#### 分组 2：骨骼与脑实质转移防线（`bone_brain_defense`）—— **含离散散点 `BONE_BRAIN_MET_GRADE` (`chartMode: 'dots'`)**
- **核心指标**：
  1. `BONE_BRAIN_MET_GRADE`（全身骨骼显像/WB-MRI/PET 与头颅增强 MRI 转移防线综合分级，`级`，0–3 级，**`chartMode: 'dots'`, `discrete: true` 离散散点**）；
  2. `SERUM_ALP`（血清碱性磷酸酶，`U/L`，`chartMode: 'curve'`）。
- **临床意义**：
  - 针对 CCSK **「骨转移嗜性 + 远期脑实质复发头号庇护所」**的双重生物学特性，必须将全身骨骼与头颅增强 MRI 纳入结构化等级监控：`0 级` = 全身骨/骨髓影像与头颅增强 MRI 双阴性（或原骨病灶完全钙化硬化且代谢阴性，脑实质无异常强化）；`1 级` = 可疑骨皮质反应性重塑或非特异微斑点，需 6–8 周短间隔复核；`2 级` = 确诊单发/寡转移骨或肺病灶经化疗及局部放疗后显著缩小、硬化缓解中（头颅阴性）；`3 级` = 存在明确活动性溶骨破坏转移灶或**新发脑实质强化病灶**。
  - `SERUM_ALP` 在儿童生长期存在生理性高水平（1–12 岁参考 `140–420 U/L`），但当合并骨皮质破坏与成骨修复反应时可显著波动，需结合骨痛体征与全身 WB-MRI 综合判读。
- **5 点离散散点与趋势示例数据**：
  - **档案 A（林沐阳 · COG Stage II · 全程骨骼与头颅增强 MRI 零转移防线稳固）**：
    - `2026-03-12`（首诊基线骨显像 + 头颅增强 MRI）：`BONE_BRAIN_MET_GRADE = 0 级` · `SERUM_ALP = 245 U/L`
    - `2026-05-06`（第 6 周随访）：`BONE_BRAIN_MET_GRADE = 0 级` · `SERUM_ALP = 218 U/L`
    - `2026-07-10`（中期头颅 MRI + 胸腹复查）：`BONE_BRAIN_MET_GRADE = 0 级` · `SERUM_ALP = 226 U/L`
    - `2026-09-18`（24 周结疗头颅增强 MRI + 全身骨/WB-MRI）：`BONE_BRAIN_MET_GRADE = 0 级` · `SERUM_ALP = 238 U/L`
    - `2026-11-20`（结疗后 2 个月复查）：`BONE_BRAIN_MET_GRADE = 0 级` · `SERUM_ALP = 252 U/L`
  - **档案 B（沈知夏 · SIOP Stage IV · 初诊左髂骨孤立溶骨转移 `3 级` 经全身强化+局部 25.2 Gy 放疗逐步成骨硬化修复至 `0 级` 完全代谢缓解，头颅 MRI 全程阴性）**：
    - `2026-02-15`（首诊左髂骨翼 1.6 cm 溶骨灶 PET SUVmax 6.8，头颅增强 MRI 阴性）：`BONE_BRAIN_MET_GRADE = 3 级` · `SERUM_ALP = 468 U/L`（轻度高于儿童上限，反映骨溶骨/成骨活跃）
    - `2026-04-08`（6 周新辅助 AVD 后左髂骨病灶 SUVmax 降至 2.6，边缘开始硬化）：`BONE_BRAIN_MET_GRADE = 2 级` · `SERUM_ALP = 355 U/L`
    - `2026-06-22`（ICE/CVD 强化 + 左髂骨 25.2 Gy 巩固放疗后）：`BONE_BRAIN_MET_GRADE = 2 级` · `SERUM_ALP = 290 U/L`
    - `2026-09-10`（术后第 24 周 WB-MRI 示髂骨区仅留陈旧骨硬化斑、DWI 无受限，头颅 MRI 阴性）：`BONE_BRAIN_MET_GRADE = 1 级` · `SERUM_ALP = 248 U/L`
    - `2026-11-22`（34 周结疗 PET-CT 髂骨 SUVmax 1.3 完全代谢阴性 + 头颅增强 MRI 阴性）：`BONE_BRAIN_MET_GRADE = 0 级` · `SERUM_ALP = 235 U/L`

#### 分组 3：孤立肾小球滤过功能（`solitary_kidney_gfr`）
- **核心指标**：`SERUM_CREATININE`（血清肌酐酶法，`μmol/L`，`chartMode: 'curve'`）、`EGFR_SCHWARTZ`（儿童床旁改良 Schwartz 公式估算肾小球滤过率，`mL/min/1.73m²`，`chartMode: 'curve'`）、`CYSTATIN_C`（血清胱抑素 C，`mg/L`，`chartMode: 'curve'`）。
- **临床意义**：
  - 几乎所有 CCSK 患儿均接受**单侧根治性肾切除术**（因 CCSK 多起源于肾髓质中央、边界呈浸润性生长且高复发风险，**原则上严禁对单侧 CCSK 实施保留肾单位部分切除术 NSS！**），术后患儿终身依赖**唯一健存的对侧孤立肾（Solitary Kidney）**生存。
  - **孤立肾药物禁忌铁律**：化疗期间及终身随访必须同步联合检测**血肌酐 + 胱抑素 C**（因强化化疗期患儿食欲下降、肌肉量减少会导致血肌酐「假性偏低」从而高估真实 GFR，胱抑素 C 可精准纠偏！），计算改良 Schwartz `eGFR = 36.5 × 身高(cm) / 血肌酐(μmol/L)`；**退热镇痛首选对乙酰氨基酚（扑热息痛），严禁自行服用布洛芬/美洛昔康等非甾体抗炎药（NSAIDs，会收缩入球小动脉诱发孤立肾急性肾损伤 AKI！），慎用氨基糖苷类、万古霉素及不明中药成分，增强 CT 造影前必须充分水化评估 eGFR**。
- **5 点趋势示例数据**：
  - **档案 A（林沐阳 · 右肾切除术后左孤立肾代偿优异，eGFR 全程维持 >100 mL/min/1.73m²）**：
    - `2026-03-12`（右肾切除术后第 3 天适应期，身高 93.0 cm）：`SERUM_CREATININE = 33 μmol/L` · `EGFR_SCHWARTZ = 102.8 mL/min/1.73m²` · `CYSTATIN_C = 0.84 mg/L`
    - `2026-05-06`（Regimen I 第 6 周）：`SERUM_CREATININE = 32 μmol/L` · `EGFR_SCHWARTZ = 106.6 mL/min/1.73m²` · `CYSTATIN_C = 0.80 mg/L`
    - `2026-07-10`（Regimen I 第 15 周）：`SERUM_CREATININE = 31 μmol/L` · `EGFR_SCHWARTZ = 111.2 mL/min/1.73m²` · `CYSTATIN_C = 0.78 mg/L`
    - `2026-09-18`（Regimen I 24 周结疗，身高 96.2 cm）：`SERUM_CREATININE = 32 μmol/L` · `EGFR_SCHWARTZ = 109.7 mL/min/1.73m²` · `CYSTATIN_C = 0.77 mg/L`
    - `2026-11-20`（结疗后 2 个月，身高 97.5 cm）：`SERUM_CREATININE = 31 μmol/L` · `EGFR_SCHWARTZ = 114.8 mL/min/1.73m²` · `CYSTATIN_C = 0.75 mg/L`
  - **档案 B（沈知夏 · 左肾切除术后接受含异环磷酰胺+卡铂 ICE 强化化疗，右孤立肾 eGFR 轻度波动后稳健恢复至 98.6 mL/min/1.73m²）**：
    - `2026-02-15`（术前双肾在位基线，身高 107.0 cm）：`SERUM_CREATININE = 34 μmol/L` · `EGFR_SCHWARTZ = 114.9 mL/min/1.73m²` · `CYSTATIN_C = 0.72 mg/L`
    - `2026-04-08`（延期左肾切除术后早期，身高 107.4 cm）：`SERUM_CREATININE = 41 μmol/L` · `EGFR_SCHWARTZ = 95.6 mL/min/1.73m²` · `CYSTATIN_C = 0.88 mg/L`
    - `2026-06-22`（术后 ICE 异环磷酰胺+卡铂周期期，按 Calvert 公式基于 GFR 精准计算卡铂 AUC 剂量）：`SERUM_CREATININE = 44 μmol/L` · `EGFR_SCHWARTZ = 89.6 mL/min/1.73m²` · `CYSTATIN_C = 0.94 mg/L`
    - `2026-09-10`（强化后期）：`SERUM_CREATININE = 42 μmol/L` · `EGFR_SCHWARTZ = 94.7 mL/min/1.73m²` · `CYSTATIN_C = 0.89 mg/L`
    - `2026-11-22`（34 周结疗，身高 110.8 cm）：`SERUM_CREATININE = 41 μmol/L` · `EGFR_SCHWARTZ = 98.6 mL/min/1.73m²` · `CYSTATIN_C = 0.85 mg/L`

#### 分组 4：环磷酰胺/异环磷酰胺肾小管与蛋白尿监测（`tubular_proteinuria`）—— **含离散散点 `HEMATURIA_GRADE` (`chartMode: 'dots'`)**
- **核心指标**：
  1. `UACR_LEVEL`（晨尿白蛋白/肌酐比值，`mg/g`，`chartMode: 'curve'`）；
  2. `SERUM_PHOSPHORUS`（血清无机磷，`mmol/L`，`chartMode: 'curve'`）；
  3. `HEMATURIA_GRADE`（CTCAE v5.0 出血性膀胱炎与血尿分级，`级`，0–3 级，**`chartMode: 'dots'`, `discrete: true` 离散散点**）。
- **临床意义**：
  - **环磷酰胺（COG Regimen I 累积约 `14.7 g/m²`）与异环磷酰胺（SIOP UMBRELLA 高危/复发 ICE 方案）双重泌尿毒性防线**：
    1) **丙烯醛（Acrolein）代谢物诱发出血性膀胱炎（`HEMATURIA_GRADE` 0–3 级）**：每次输注大剂量环磷酰胺或异环磷酰胺时，必须同步给予等剂量或超剂量 **美司钠（Mesna）静脉推注/持续滴注（0h, 4h, 8h）+ `3000 mL/m²/d` 充分水化**，稀释并中和尿液中的丙烯醛；每周期化疗日逐日监测尿常规潜血与镜检红细胞。
    2) **氯乙醛代谢物诱发近端肾小管损伤 / Fanconi 综合征（`SERUM_PHOSPHORUS`）**：异环磷酰胺（尤其累积剂量 `>45–60 g/m²`、`<5 岁` 幼儿且合并单侧肾切除及卡铂联用时）易损伤孤立肾近端肾小管刷状缘，导致**肾性失磷（血磷 `<1.0–1.1 mmol/L`）、肾性糖尿、氨基酸尿及正常阴离子间隙代谢性酸中毒**，若漏诊将引起低磷性佝偻病与骨骼软化！
    3) **孤立肾高滤过微量白蛋白尿（`UACR_LEVEL`）**：单侧肾切除后剩余肾单位长期处于高灌注高滤过状态，`UACR ≥30 mg/g` 是比血肌酐升高早数年出现的肾小球足细胞应力预警信号。
- **5 点趋势与离散散点示例数据**：
  - **档案 A（林沐阳 · Regimen I 大剂量环磷酰胺期第 2 大周期出现一过性 `1 级` 无症状镜下血尿，经美司钠加密解救后迅速归 `0 级`，肾小管血磷与 UACR 全程正常）**：
    - `2026-03-12`（术后基线）：`UACR_LEVEL = 12.0 mg/g` · `SERUM_PHOSPHORUS = 1.62 mmol/L` · `HEMATURIA_GRADE = 0 级`
    - `2026-05-06`（Regimen I 环磷酰胺 `440 mg/m²/d × 5d` 周期末出现镜下红细胞 8–12/HPF 无尿痛）：`UACR_LEVEL = 16.5 mg/g` · `SERUM_PHOSPHORUS = 1.54 mmol/L` · `HEMATURIA_GRADE = 1 级`（美司钠追加至 CTX 总量的 120% 并维持 24h 水化，48h 内尿红细胞转阴）
    - `2026-07-10`（第 15 周随访）：`UACR_LEVEL = 14.2 mg/g` · `SERUM_PHOSPHORUS = 1.58 mmol/L` · `HEMATURIA_GRADE = 0 级`
    - `2026-09-18`（24 周结疗）：`UACR_LEVEL = 13.0 mg/g` · `SERUM_PHOSPHORUS = 1.60 mmol/L` · `HEMATURIA_GRADE = 0 级`
    - `2026-11-20`（结疗后 2 个月）：`UACR_LEVEL = 11.5 mg/g` · `SERUM_PHOSPHORUS = 1.64 mmol/L` · `HEMATURIA_GRADE = 0 级`
  - **档案 B（沈知夏 · 术后 ICE 异环磷酰胺周期出现轻度一过性肾小管失磷 `1.06 mmol/L` 与微量白蛋白尿 `38.0 mg/g` 及 `1 级` 镜下血尿，经口服中性磷溶液补充与护肾水化后全面恢复）**：
    - `2026-02-15`（基线）：`UACR_LEVEL = 10.5 mg/g` · `SERUM_PHOSPHORUS = 1.56 mmol/L` · `HEMATURIA_GRADE = 0 级`
    - `2026-04-08`（左肾切除术后）：`UACR_LEVEL = 18.0 mg/g` · `SERUM_PHOSPHORUS = 1.48 mmol/L` · `HEMATURIA_GRADE = 0 级`
    - `2026-06-22`（ICE 异环磷酰胺 `3 g/m²/d × 3d` 强化中期）：`UACR_LEVEL = 38.0 mg/g`（轻度微量白蛋白尿）· `SERUM_PHOSPHORUS = 1.06 mmol/L`（轻度近端肾小管失磷，短期口服复合磷酸盐溶液纠正）· `HEMATURIA_GRADE = 1 级`
    - `2026-09-10`（强化后期）：`UACR_LEVEL = 24.5 mg/g`（回落至 `<30` 正常区间）· `SERUM_PHOSPHORUS = 1.32 mmol/L` · `HEMATURIA_GRADE = 0 级`
    - `2026-11-22`（34 周结疗）：`UACR_LEVEL = 16.0 mg/g` · `SERUM_PHOSPHORUS = 1.45 mmol/L` · `HEMATURIA_GRADE = 0 级`

#### 分组 5：孤立肾代偿肥大与血压监控（`solitary_kidney_bp`）
- **核心指标**：`CONTRA_KIDNEY_LEN`（对侧健存孤立肾肾脏彩色多普勒超声最大长径，`mm`，`chartMode: 'curve'`）、`SBP_PERCENTILE`（按美国儿科学会 AAP / 中国儿童血压参照表换算的同年龄、同性别、同身高收缩压百分位数，`P%`，`chartMode: 'curve'`）。
- **临床意义**：
  - 单侧根治性肾切除后，健侧孤立肾通过单肾单位血流量增加与近端小管体积增大发生**生理性代偿性肥大（Compensatory Renal Hypertrophy）**，超声下表现为健肾长径稳步增长、肾皮质饱满、肾内叶间动脉阻力指数（RI `<0.70`）正常——这是评估孤立肾功能储备健康的黄金形态学指标（同时要注意侧腹部放疗照射野必须严格限制在对侧肾脏轮廓之外，确保对侧健肾受照剂量 `<1.5–2.0 Gy`！）。
  - 孤立肾伴腹部放疗史患儿远期发生**肾实质性/肾血管性高血压**风险高于同龄儿童（尤其若放疗野邻近腹主动脉或对侧肾动脉开口），每次门诊必须使用合适尺寸儿童袖带静息测量右上肢血压并换算为身高校正百分位数（目标 `<90 P%`）。
- **5 点趋势示例数据**：
  - **档案 A（林沐阳 · 左孤立肾从术后 `66.0 mm` 稳步良性代偿增长至 `75.0 mm`，收缩压百分位稳定在 `52–58 P%`）**：
    - `2026-03-12`：`CONTRA_KIDNEY_LEN = 66.0 mm` · `SBP_PERCENTILE = 58 P%`（94/56 mmHg）
    - `2026-05-06`：`CONTRA_KIDNEY_LEN = 68.5 mm` · `SBP_PERCENTILE = 55 P%`
    - `2026-07-10`：`CONTRA_KIDNEY_LEN = 71.0 mm` · `SBP_PERCENTILE = 54 P%`
    - `2026-09-18`：`CONTRA_KIDNEY_LEN = 73.2 mm` · `SBP_PERCENTILE = 52 P%`
    - `2026-11-20`：`CONTRA_KIDNEY_LEN = 75.0 mm` · `SBP_PERCENTILE = 53 P%`（95/58 mmHg，血压理想）
  - **档案 B（沈知夏 · 右孤立肾从 `74.0 mm` 代偿增长至 `83.5 mm`，血压百分位维持 `60–68 P%`）**：
    - `2026-02-15`：`CONTRA_KIDNEY_LEN = 74.0 mm` · `SBP_PERCENTILE = 62 P%`（98/60 mmHg）
    - `2026-04-08`：`CONTRA_KIDNEY_LEN = 76.8 mm` · `SBP_PERCENTILE = 68 P%`（术后疼痛/水化期轻度波动，`<90 P%`）
    - `2026-06-22`：`CONTRA_KIDNEY_LEN = 79.5 mm` · `SBP_PERCENTILE = 64 P%`
    - `2026-09-10`：`CONTRA_KIDNEY_LEN = 81.8 mm` · `SBP_PERCENTILE = 61 P%`
    - `2026-11-22`：`CONTRA_KIDNEY_LEN = 83.5 mm` · `SBP_PERCENTILE = 60 P%`

#### 分组 6：多柔比星心脏远期毒性防线（`dox_cardiac_guard`）
- **核心指标**：`ECHO_LVEF`（超声心动图左心室射血分数，`%`，`chartMode: 'curve'`）、`ECHO_GLS`（二维斑点追踪超声心动图左室整体纵向应变绝对值，`%`，`chartMode: 'curve'`）、`NT_PROBNP`（血清 N 末端脑钠肽前体，`pg/mL`，`chartMode: 'curve'`）。
- **临床意义**：
  - 多柔比星（Doxorubicin / Adriamycin）是使 CCSK 治愈率翻倍的绝对基石药物（NWTS-3 证实加入多柔比星显著降低复发率），但在 COG AREN0321 Regimen I 中累积剂量达 **`225 mg/m²`（`45 mg/m² × 5` 个含蒽环周期）**，在 SIOP UMBRELLA 高危方案中可达 **`250–300 mg/m²`**，且 CCSK 发病高峰恰处心肌细胞尚未成熟的 **1–4 岁婴幼儿期**（COG 长期幸存者指南将 `<4 岁` 接受任何剂量蒽环类或累积 `≥250 mg/m²` 列为远期心肌病高危人群！）。
  - **右雷佐生（Dexrazoxane）护心规范**：推荐每次输注多柔比星前 30 分钟静脉滴注右雷佐生（与多柔比星剂量比 `10 : 1`）螯合心肌细胞内自由铁、阻断拓扑异构酶 IIβ 介导的双链 DNA 断裂；每累积 `100–150 mg/m²`、结疗时及结疗后每 1–2 年复查心脏超声 `LVEF` + 高敏心肌应变 `GLS`（绝对值 `≥18%–20%`）。
- **5 点趋势示例数据**：
  - **档案 A（林沐阳 · 多柔比星累积 `225 mg/m²` 全程联用右雷佐生护心，LVEF 与 GLS 稳如磐石）**：
    - `2026-03-12`（化疗前基线）：`ECHO_LVEF = 67 %` · `ECHO_GLS = 21.4 %` · `NT_PROBNP = 68 pg/mL`
    - `2026-05-06`（累积多柔比星 `90 mg/m²`）：`ECHO_LVEF = 66 %` · `ECHO_GLS = 21.0 %` · `NT_PROBNP = 85 pg/mL`
    - `2026-07-10`（累积多柔比星 `180 mg/m²`）：`ECHO_LVEF = 65 %` · `ECHO_GLS = 20.3 %` · `NT_PROBNP = 96 pg/mL`
    - `2026-09-18`（累积多柔比星 `225 mg/m²` 封顶结疗）：`ECHO_LVEF = 65 %` · `ECHO_GLS = 20.1 %` · `NT_PROBNP = 82 pg/mL`
    - `2026-11-20`（结疗后 2 个月）：`ECHO_LVEF = 66 %` · `ECHO_GLS = 20.8 %` · `NT_PROBNP = 62 pg/mL`
  - **档案 B（沈知夏 · SIOP 新辅助 AVD + 术后强化累积多柔比星 `250 mg/m²` + 右雷佐生护心）**：
    - `2026-02-15`（基线）：`ECHO_LVEF = 66 %` · `ECHO_GLS = 21.2 %` · `NT_PROBNP = 58 pg/mL`
    - `2026-04-08`（术前累积 `50 mg/m²`）：`ECHO_LVEF = 65 %` · `ECHO_GLS = 20.8 %` · `NT_PROBNP = 74 pg/mL`
    - `2026-06-22`（累积 `150 mg/m²`）：`ECHO_LVEF = 63 %` · `ECHO_GLS = 19.6 %` · `NT_PROBNP = 112 pg/mL`
    - `2026-09-10`（累积 `250 mg/m²` 封顶）：`ECHO_LVEF = 62 %` · `ECHO_GLS = 19.2 %` · `NT_PROBNP = 105 pg/mL`
    - `2026-11-22`（34 周结疗）：`ECHO_LVEF = 64 %` · `ECHO_GLS = 20.0 %` · `NT_PROBNP = 70 pg/mL`

#### 分组 7：血液学与强化化疗耐受（`hematology_tolerance`）
- **核心指标**：`ANC`（中性粒细胞绝对值，`×10⁹/L`，`chartMode: 'curve'`）、`PLT`（血小板计数，`×10⁹/L`，`chartMode: 'curve'`）、`HB`（血红蛋白浓度，`g/L`，`chartMode: 'curve'`）。
- **临床意义**：
  - COG Regimen I（连续 5 天环磷酰胺 `440 mg/m²/d` + 依托泊苷 `100 mg/m²/d` 周期）及 SIOP UMBRELLA 高危 ICE 周期骨髓抑制显著，化疗结束后 24–48 小时常规给予 G-CSF / PEG-rhG-CSF 支持，并全程口服**复方磺胺甲噁唑（SMZ-TMP，25 mg/kg/d 每周连服 3 天）预防耶氏肺孢子菌肺炎（PJP）**。
  - 粒缺伴发热（`ANC <0.5 ×10⁹/L` 且单次耳温 `≥38.3℃` 或 `≥38.0℃` 持续 1h）必须在 **1 小时黄金窗口内** 留取双套血培养并经验性静滴抗假单胞菌 β-内酰胺类抗生素（如哌拉西林他唑巴坦或头孢吡肟，**避免经验性联用肾毒性氨基糖苷类或万古霉素保护孤立肾！**）。
- **5 点趋势示例数据**：
  - **档案 A（林沐阳 · Regimen I 周期血象低谷与衔接恢复）**：
    - `2026-03-12`（术后基线）：`ANC = 4.20 ×10⁹/L` · `PLT = 345 ×10⁹/L` · `HB = 112 g/L`
    - `2026-05-06`（CTX+VP-16 周期第 10 天低谷后回升期）：`ANC = 0.68 ×10⁹/L` · `PLT = 82 ×10⁹/L` · `HB = 96 g/L`
    - `2026-07-10`（第 15 周新周期准入达标）：`ANC = 1.65 ×10⁹/L` · `PLT = 168 ×10⁹/L` · `HB = 108 g/L`
    - `2026-09-18`（24 周结疗恢复）：`ANC = 2.40 ×10⁹/L` · `PLT = 235 ×10⁹/L` · `HB = 119 g/L`
    - `2026-11-20`（结疗后 2 个月）：`ANC = 3.15 ×10⁹/L` · `PLT = 276 ×10⁹/L` · `HB = 126 g/L`
  - **档案 B（沈知夏 · SIOP AVD → ICE/CVD 强化周期血象追踪）**：
    - `2026-02-15`（首诊基线）：`ANC = 4.85 ×10⁹/L` · `PLT = 360 ×10⁹/L` · `HB = 109 g/L`
    - `2026-04-08`（新辅助后围术期）：`ANC = 2.10 ×10⁹/L` · `PLT = 215 ×10⁹/L` · `HB = 114 g/L`（术前/放疗前维持 Hb ≥100 g/L）
    - `2026-06-22`（ICE 异环磷酰胺+卡铂+依托泊苷第 11 天骨髓抑制低谷）：`ANC = 0.35 ×10⁹/L`（G-CSF 支持无发热平稳度过）· `PLT = 54 ×10⁹/L` · `HB = 91 g/L`
    - `2026-09-10`（第 24 周周期前达标）：`ANC = 1.52 ×10⁹/L` · `PLT = 145 ×10⁹/L` · `HB = 106 g/L`
    - `2026-11-22`（34 周结疗）：`ANC = 2.68 ×10⁹/L` · `PLT = 224 ×10⁹/L` · `HB = 121 g/L`

#### 分组 8：长春新碱周围神经与放疗毒性（`vcr_rt_neuro`）—— **离散散点 `VCR_NEURO_GRADE` (`chartMode: 'dots'`)**
- **核心指标**：`VCR_NEURO_GRADE`（长春新碱 Vincristine 周围运动/感觉与自主神经毒性 CTCAE v5.0 分级，`级`，0–3 级，**`chartMode: 'dots'`, `discrete: true` 离散散点**）。
- **临床意义**：
  - 长春新碱（`1.5 mg/m²`，单次封顶 `2.0 mg`；`<10 kg` 婴幼儿按体重 `0.05 mg/kg` 精细折算）在 Regimen I 与 SIOP UMBRELLA 方案中密集每周给药，通过抑制微管蛋白聚合干扰轴浆运输，极易诱发幼儿**双下肢胫前肌无力/足下垂（跨阈步态、不愿走路/易绊倒）、手指精细抓握受限、上睑下垂、下颌咀嚼神经痛及自主神经麻痹性便秘/肠梗阻**。
  - **药物相互作用死命令**：**使用长春新碱前后严禁同时使用三唑类抗真菌药（伊曲康唑、伏立康唑、泊沙康唑，强烈抑制肝脏 CYP3A4 代谢，可引发致残性 3–4 级四肢瘫痪与麻痹性肠梗阻！）**。出现 `2 级` 足背屈无力时，应早期介入儿童康复科定制夜间**踝足矫形器（AFO）**牵伸跟腱防止挛缩，并在结疗后 3–6 个月内完全逆转。同时注意**放线菌素 D（SIOP 术前 AVD）或多柔比星在侧腹部放疗前后 1–2 周内需警惕放射性回忆性皮炎/肠炎（Radiation Recall）**，放疗同步周按方案规范豁免或下调多柔比星剂量。
- **5 点离散散点示例数据**：
  - **档案 A（林沐阳 · 密集长春新碱周出现 `1 级` 轻度跟腱反射减弱与便秘，口服乳果糖顺利管理，结疗后恢复 `0 级`）**：
    - `2026-03-12`：`VCR_NEURO_GRADE = 0 级`
    - `2026-05-06`：`VCR_NEURO_GRADE = 1 级`（跟腱反射略减弱、大便偏干，步态稳，乳果糖每日调理无需减量）
    - `2026-07-10`：`VCR_NEURO_GRADE = 1 级`
    - `2026-09-18`：`VCR_NEURO_GRADE = 0 级`
    - `2026-11-20`：`VCR_NEURO_GRADE = 0 级`
  - **档案 B（沈知夏 · 强化中期累计多剂 VCR 后出现 `2 级` 轻度左足背屈无力与步态微跛，经暂停 1 剂 VCR + 夜间踝足支具拉伸康复后逆转至 `0 级`）**：
    - `2026-02-15`：`VCR_NEURO_GRADE = 0 级`
    - `2026-04-08`：`VCR_NEURO_GRADE = 1 级`
    - `2026-06-22`：`VCR_NEURO_GRADE = 2 级`（跑跳时左前足轻度下垂易绊，无肠梗阻；暂缓 1 次 VCR 并配戴轻便 AFO 康复训练）
    - `2026-09-10`：`VCR_NEURO_GRADE = 1 级`（足背屈肌力恢复至 4+/5 级，独立行走平稳）
    - `2026-11-22`：`VCR_NEURO_GRADE = 0 级`（步态与精细动作完全恢复正常）

#### 分组 9：儿童体格生长与脊柱对称性（`growth_spine_qol`）
- **核心指标**：`HEIGHT_SDS`（同年龄同性别身高标准差积分 Z-score，`SD`，`chartMode: 'curve'`）、`BMI_SDS`（体重指数年龄标准差积分，`SD`，`chartMode: 'curve'`）、`LANSKY_SCORE`（Lansky 儿童游戏体能评分，`分`，0–100 分，`chartMode: 'curve'`）。
- **临床意义**：
  - **侧腹部放疗与脊柱对称勾画铁律**：低龄儿童接受单侧腹部瘤床放疗（`10.8 Gy / 6 f`）时，若射野仅覆盖半侧椎体，会导致受照侧椎体终板软骨生长受抑而对侧正常生长，远期造成严重的**医源性脊柱侧弯（Scoliosis）**！现代儿童放疗规范（COG / SIOP-RTSG）强制要求**将相邻胸腰椎全椎体横径连同双侧椎弓根完整、均匀纳入 `10.8 Gy` 等剂量曲线内（Homogeneous Whole-Vertebral-Body Irradiation）**，并采用调强放疗（IMRT/VMAT）或质子治疗严密保护对侧孤立肾、肝脏与卵巢/睾丸。
  - **孤立肾运动安全与返园康复**：结疗后 `LANSKY_SCORE` 达 `90–100 分` 即可正常入托/返校；家长须知晓**孤立肾保护终身守则**：鼓励游泳、骑车（防摔把撞击腹部）、跑步、乒乓球、羽毛球等非接触有氧运动，避免剧烈腰腹重击类竞技运动，每年体检复查身高坐高比、脊柱前屈 Adams 试验、血压、尿白蛋白/肌酐比值与双侧肾床/孤立肾超声。
- **5 点趋势示例数据**：
  - **档案 A（林沐阳 · 2 岁 8 个月 → 3 岁 4 个月 · 侧腹部 10.8 Gy 含全椎体对称均质 IMRT 照射，身高稳步追赶、脊柱笔直、Lansky 满分 100）**：
    - `2026-03-12`（术后恢复期，身高 93.0 cm）：`HEIGHT_SDS = +0.10 SD` · `BMI_SDS = -0.15 SD` · `LANSKY_SCORE = 70 分`
    - `2026-05-06`（放疗与前 6 周化疗后）：`HEIGHT_SDS = +0.05 SD` · `BMI_SDS = -0.38 SD` · `LANSKY_SCORE = 80 分`
    - `2026-07-10`（第 15 周）：`HEIGHT_SDS = +0.08 SD` · `BMI_SDS = -0.22 SD` · `LANSKY_SCORE = 90 分`
    - `2026-09-18`（24 周结疗，身高 96.2 cm）：`HEIGHT_SDS = +0.12 SD` · `BMI_SDS = -0.05 SD` · `LANSKY_SCORE = 90 分`
    - `2026-11-20`（结疗后 2 个月，身高 97.5 cm，脊柱对称无侧弯）：`HEIGHT_SDS = +0.18 SD` · `BMI_SDS = +0.08 SD` · `LANSKY_SCORE = 100 分`（准备春季入幼儿园小班）
  - **档案 B（沈知夏 · 4 岁 6 个月 → 5 岁 3 个月 · 34 周高危全程结疗后营养与体能迅速回升）**：
    - `2026-02-15`（首诊基线，身高 107.0 cm）：`HEIGHT_SDS = +0.22 SD` · `BMI_SDS = -0.20 SD` · `LANSKY_SCORE = 70 分`（左髂骨转移轻度跛行痛）
    - `2026-04-08`（新辅助骨痛消失+左肾切除术后）：`HEIGHT_SDS = +0.18 SD` · `BMI_SDS = -0.32 SD` · `LANSKY_SCORE = 80 分`
    - `2026-06-22`（ICE 强化与放疗期肠内高蛋白营养支持）：`HEIGHT_SDS = +0.12 SD` · `BMI_SDS = -0.45 SD` · `LANSKY_SCORE = 80 分`
    - `2026-09-10`（第 24 周后期）：`HEIGHT_SDS = +0.15 SD` · `BMI_SDS = -0.18 SD` · `LANSKY_SCORE = 90 分`
    - `2026-11-22`（34 周结疗，身高 110.8 cm）：`HEIGHT_SDS = +0.20 SD` · `BMI_SDS = +0.02 SD` · `LANSKY_SCORE = 100 分`（活泼跑跳无骨痛，返幼儿园大班）

---

## 4. 真实儿童肾透明细胞肉瘤（CCSK）代表性治疗方案库

供 `treatment_courses` 表、治疗泳道与新增治疗 `<dialog>` 弹窗预设下拉及演示数据使用：

| 方案类别 (`courseKind`) | 代表性方案名称 | 适用人群与分期背景 | 核心手术规范 / 给药剂量与标准时序 | 关键毒性监测与防错红线 |
|---|---|---|---|---|
| `radical_nephrectomy_ln` | **经腹根治性肾切除术 + 区域淋巴结系统采样术（Upfront or Delayed Radical Nephrectomy + ≥7 Regional LN Sampling）** | • **COG 体系**：一期可完整切除的单侧肾肿块（**术前禁经皮穿刺防升 III 期**）；<br>• **SIOP UMBRELLA 体系**：经 4–6 周术前新辅助化疗缩瘤后的延期根治性手术 | • 经腹横切口完整显露肾蒂血管（排查肾静脉/下腔静脉癌栓），整块完整切除患侧肾脏、肾周筋膜（Gerota 筋膜）内脂肪及输尿管（**严禁包膜内剜除或单侧 CCSK 保肾部分切除 NSS！**）；<br>• **强制系统采样同侧肾门 + 腹主动脉旁（左）/下腔静脉旁及腔主间（右）区域淋巴结（目标采样枚数 `≥7 枚`）**；<br>• 病理规范送检肾窦多点切片与新鲜/石蜡组织 `BCOR-ITD` + `YWHAE::NUTM2` 分子检测 | 严防术中挤压破裂溢漏（一旦肿瘤破裂播散即升为 Stage III 甚至需全腹放疗）；术后严密监测**对侧孤立肾尿量（`>1–2 mL/kg/h`）、血肌酐/胱抑素 C 与血压**，终身禁用 NSAIDs 肾毒性退热止痛药 |
| `cog_aren0321_regimen_i` | **COG AREN0321 / NWTS-5 Regimen I 强化交替化疗方案（24 周）** | **COG Stage I–III（及部分初治 Stage IV）CCSK 标准一线全身化疗骨架** | 总疗程 **24 周**，由 **VDC（长春新碱+多柔比星+环磷酰胺）** 与 **CE（环磷酰胺+依托泊苷）** 每 3 周交替组成：<br>• **长春新碱（VCR）** `1.5 mg/m²`（最大 2.0 mg；`<10 kg` 按 `0.05 mg/kg`）在指定周静脉推注；<br>• **多柔比星（DOX）** `45 mg/m²` IV（共 5 个含蒽环周期，**总累积剂量 `225 mg/m²`**，推荐按 10:1 联用右雷佐生护心；与腹部放疗同步周按规程调整/错峰防放射增敏肠炎）；<br>• **环磷酰胺（CTX）**：在 VDC 周期 `440 mg/m²/d × 3d`（或方案单次分日给药）+ 在 CE 周期 **`440 mg/m²/d × 5d`**（全程配伍等量**美司钠 Mesna + 3000 mL/m²/d 水化**）；<br>• **依托泊苷（VP-16）**：在 CE 周期 **`100 mg/m²/d × 5d`** IV | 监测 CE 周期后第 8–12 天 IV 度粒缺（G-CSF 支持 + SMZ-TMP 防 PJP）；逐日查尿常规防出血性膀胱炎；监测心脏超声 LVEF/GLS 与 VCR 足下垂/便秘（禁联三唑类抗真菌药） |
| `siop_umbrella_avd_ice` | **SIOP-RTSG UMBRELLA 高危（HR）方案：术前 AV/AVD 新辅助 + 术后 ICE / CVD 交替强化（27–34 周）** | **SIOP-RTSG UMBRELLA 体系下所有 Stage II–IV CCSK（术后归入 High-Risk 高危组）** | • **术前新辅助（4–6 周）**：局限期 4 周 AV（放线菌素 D + 长春新碱），初诊转移期（Stage IV）6 周 AVD（加多柔比星 `50 mg/m²`）；<br>• **术后高危强化（约 27–34 周）**：采用 **异环磷酰胺（Ifosfamide `3000 mg/m²/d × 3d` + 美司钠）+ 卡铂（Carboplatin 按孤立肾 GFR Calvert 公式核算）+ 依托泊苷（Etoposide `150 mg/m²/d × 3d`）[ICE]** 与 **环磷酰胺（CTX）+ 多柔比星（DOX，总累积上限 `250–300 mg/m²`）+ 长春新碱（VCR）[CVD]** 交替巩固 | 异环磷酰胺联合卡铂期间**高度警惕孤立肾近端肾小管 Fanconi 综合征（每次复查血磷、血钾、碳酸氢根与晨尿 UACR）**及卡铂高频听力损伤（复查纯音测听/耳声发射 OAE） |
| `flank_met_radiotherapy` | **术后侧腹部瘤床调强放疗（Flank IMRT `10.8 Gy`）± 骨/脑转移灶局部精确放疗** | • **COG Stage II–IV** 及 **SIOP Stage II–III（及 IV）** CCSK（注：COG AREN0321 仅对中心复核确诊且淋巴结采样阴性 `N0` 的纯粹 **Stage I** 免除腹部放疗！） | • **照射时机**：根治性肾切除术后 **第 7–14 天内** 尽早启动；<br>• **侧腹部瘤床剂量**：标准 **`10.8 Gy / 6 次`（单次 `1.8 Gy`）**；若切缘肉眼残余或阳性大淋巴结未切净，局部缩野推量 `+10.8 Gy`（至 `21.6 Gy`）；<br>• **勾画铁律**：**必须将邻近胸腰椎全椎体对称均匀包入靶区（防远期脊柱侧弯）**，且严格限制**对侧健存孤立肾平均剂量 `<1.5–2.0 Gy`**、肝脏及盆腔性腺受照量；<br>• **转移灶放疗**：孤立/寡骨转移灶局部巩固放疗 **`25.2–30.6 Gy`**；全肺转移评估全肺低剂量放疗 `12 Gy`；脑实质复发切除术后瘤床/全脑局部放疗 | 放疗前后 1–2 周严防多柔比星/放线菌素 D 诱发放射性肠炎与肝窦阻塞综合征（SOS）；放疗期维持 `Hb ≥100 g/L`；长期随访每年评估脊柱正侧位与躯干生长对称性 |
| `relapse_ice_hdct_asct` | **复发（尤脑实质/骨复发）多学科挽救：神经外科显微切除 + ICE 二线诱导 + 大剂量化疗联合自体干细胞移植（HDCT/ASCT）** | 结疗后发生**脑实质孤立/寡复发、骨复发或局部复发**的 CCSK 患儿（现代多模态挽救下脑复发患儿 5 年二次生存率可达 ~40%–50%！） | 1. **局部清除**：脑实质单发复发灶首选**神经外科开颅显微全切术（GTR）**解除颅高压并复核分子表型（排查获得性 `TP53` 突变）；<br>2. **血脑屏障穿透性二线诱导（4–6 周期）**：**ICE 方案（异环磷酰胺 + 卡铂 + 依托泊苷）**（若初治仅用 Regimen I 未暴露过异环磷酰胺与卡铂，应答率极高！）或 **VIT（长春新碱 + 伊立替康 + 替莫唑胺）± 抗血管生成 TKI（帕唑帕尼/安罗替尼）**；<br>3. **巩固清零**：达 CR/PR 后采集外周血造血干细胞，行**塞替派（Thiotepa，高穿透血脑屏障！）+ 美法仑（Melphalan）或卡铂+依托泊苷预处理的大剂量化疗联合自体造血干细胞回输（HDCT/ASCT）** + 局部立体定向/瘤床放疗 | **孤立肾移植期护肾生死线**：大剂量化疗预处理药物必须根据孤立肾实测 GFR 精细减量调整，严密监测塞替派皮肤黏膜毒性（每 4–6h 温水淋浴擦洗防汗液排泄灼伤皮肤）、肝窦阻塞（SOS）与重度骨髓抑制感染 |

---

## 5. 精准临床试验快照与粗筛入排匹配规则（6 项代表性试验 + 硬性排除规则）

### 5.1 六项代表性临床试验快照（供 `TRIAL_SAMPLES` 与 SQLite 种子对齐）

| 序号 | NCT 编号 | 中文标题与英文原题 | 适应症 (`conditions`) | 干预方案 (`interventions`) | 分期与类型 | 中国中心 | 核心入排关注点 |
|---:|---|---|---|---|---|---|---|
| **1** | `NCT00335556` | **儿童高危肾脏肿瘤（含 I–IV 期肾透明细胞肉瘤 CCSK）采用 Regimen I 强化化疗与分期适应性放疗的国际多中心临床研究（COG AREN0321）**<br>*Treatment of High-Risk Renal Tumors, Including Clear Cell Sarcoma of the Kidney (CCSK), Diffuse Anaplastic Wilms Tumor, and Malignant Rhabdoid Tumor (AREN0321)* | `Clear Cell Sarcoma of the Kidney (CCSK)`、`Pediatric High-Risk Renal Tumors`、`Stage I-IV CCSK` | `Regimen I Chemotherapy (Vincristine, Doxorubicin, Cyclophosphamide, Etoposide)` + `Stage-Adapted Flank RT (10.8 Gy; Omitted in Confirmed N0 Stage I)` | `PHASE2` · `INTERVENTIONAL` | 北美及国际 COG 协作中心 (`hasChinaSite: false`) | **入组**：≤30 岁经中心病理确诊为肾透明细胞肉瘤（CCSK Stage I–IV），完成根治性肾切除与区域淋巴结采样（Stage I 淋巴结采样阴性探索免放疗，Stage II–III 给 10.8 Gy 侧腹放疗 + 24 周 Regimen I）；`healthyVolunteers: false` |
| **2** | `NCT05382195` | **中国儿童肾透明细胞肉瘤（CCSK）基于 `BCOR-ITD` / `YWHAE::NUTM2` 分子分型、血浆 ctDNA 动态监测与分层放化疗的多中心前瞻性临床研究（CCCG-CCSK）**<br>*Multicenter Prospective Clinical Study of Molecular Subtyping (BCOR-ITD / YWHAE::NUTM2), Plasma ctDNA MRD Tracking, and Risk-Adapted Regimen I + IMRT in Chinese Children With Clear Cell Sarcoma of the Kidney* | `Clear Cell Sarcoma of the Kidney`、`BCOR Exon 15 ITD`、`YWHAE-NUTM2 Fusion`、`Pediatric Renal Sarcoma` | `Radical Nephrectomy (≥7 LN Sampling) + Regimen I (VDC/CE) + Dexrazoxane + Flank IMRT (10.8 Gy)` + `BCOR/YWHAE Plasma ctDNA Tracking` | `PHASE2`/`PHASE3` · `INTERVENTIONAL` | **中国多中心** (`hasChinaSite: true`) | **入组**：0–18 岁中国儿童初诊 CCSK，组织 IHC（`BCOR+`/`Cyclin D1+`/`WT1-`）及 NGS/FISH 确认 `BCOR-ITD` 或 `YWHAE::NUTM2` 亚型，评估孤立肾 Schwartz eGFR ≥60 mL/min/1.73m² 且 LVEF ≥55%；`healthyVolunteers: false` |
| **3** | `NCT03691571` | **SIOP-RTSG 2016 UMBRELLA 国际儿童肾脏肿瘤综合分子病理诊断、术前新辅助化疗与高危肾透明细胞肉瘤（CCSK）强化方案研究**<br>*SIOP-RTSG 2016 UMBRELLA Integrated Clinical, Imaging, and Molecular Protocol for Pediatric Renal Tumors Including Clear Cell Sarcoma of the Kidney* | `Pediatric Renal Tumors`、`Clear Cell Sarcoma of the Kidney (CCSK)`、`Metastatic Pediatric Renal Sarcoma` | `Preoperative AV/AVD Chemotherapy -> Delayed Radical Nephrectomy -> Postoperative High-Risk ICE / CVD Regimen + Flank/Metastasis RT` | `PHASE3` · `INTERVENTIONAL` | 含中国香港及国际儿童肿瘤协作中心 (`hasChinaSite: true`) | **入组**：6 个月至 18 岁儿童肾脏肿瘤（含经同轴穿刺或术后确诊的 I–IV 期 CCSK），集中复核肾窦血管受累、≥7 枚区域淋巴结采样与血浆液体活检标志物；`healthyVolunteers: false` |
| **4** | `NCT05128175` | **安罗替尼（Anlotinib）或帕唑帕尼联合伊立替康+替莫唑胺（VIT）治疗复发或难治性 `BCOR` 变异儿童肉瘤及肾透明细胞肉瘤（CCSK）的 I/II 期临床研究**<br>*Phase I/II Study of Multi-Targeted RTK Inhibitor (Anlotinib/Pazopanib) Combined With Vincristine, Irinotecan, and Temozolomide (VIT) in Relapsed or Refractory Pediatric Clear Cell Sarcoma of the Kidney and BCOR-Rearranged/ITD Sarcomas* | `Relapsed Clear Cell Sarcoma of the Kidney`、`Refractory CCSK`、`BCOR-ITD Sarcoma`、`YWHAE-NUTM2 Sarcoma` | `Anlotinib / Pazopanib (PDGFRA/VEGFR Inhibitor) + Irinotecan + Temozolomide + Vincristine` | `PHASE1`/`PHASE2` · `INTERVENTIONAL` | **中国多中心** (`hasChinaSite: true`) | **入组**：1–18 岁一线含多柔比星/环磷酰胺方案后复发或难治性 CCSK 及 `BCOR` 家族肉瘤（基于 `BCOR-ITD` 高表达 `PDGFRA` 靶点），孤立肾 eGFR ≥60 mL/min/1.73m²，尿蛋白 `<2+`，血压控制 `<P95`；`healthyVolunteers: false` |
| **5** | `NCT04195555` | **复发性儿童肾透明细胞肉瘤（CCSK 脑实质复发与骨转移）采用 ICE 二线诱导序贯塞替派+美法仑大剂量化疗联合自体造血干细胞移植（HDCT/ASCT）的多中心 II 期研究**<br>*Multicenter Phase II Study of Salvage ICE Chemotherapy Followed by Thiotepa-Based High-Dose Chemotherapy With Autologous Stem Cell Rescue (HDCT/ASCT) and Focal RT in Relapsed Clear Cell Sarcoma of the Kidney (Brain and Bone Relapse)* | `Brain Relapse of Clear Cell Sarcoma of the Kidney`、`Bone Metastatic CCSK`、`Relapsed Pediatric Renal Sarcoma` | `Neurosurgical Resection / SBRT + Salvage ICE (Ifosfamide, Carboplatin, Etoposide) -> Thiotepa/Melphalan HDCT + Autologous Stem Cell Transplant` | `PHASE2` · `INTERVENTIONAL` | **中国及亚太儿童肿瘤移植中心** (`hasChinaSite: true`) | **入组**：≤21 岁发生远期脑实质复发或骨/肺复发的 CCSK 患者，经手术及二线 ICE 化疗达到 CR 或 VGPR/PR，孤立肾实测 GFR ≥60 mL/min/1.73m² 且 LVEF ≥50%，采集足量 CD34+ 自体干细胞 |
| **6** | `NCT05914820` | **单侧根治性肾切除联合多柔比星、环磷酰胺及侧腹部放疗后儿童肾透明细胞肉瘤（CCSK）幸存者孤立肾功能储备、动态血压、心脏应变（GLS）与远期脑复发监测前瞻性队列研究**<br>*Prospective Long-Term Survivorship Cohort of Solitary Kidney GFR/UACR, Ambulatory Blood Pressure, Myocardial Strain (GLS), Spine Symmetry, and Brain MRI Surveillance in Pediatric Clear Cell Sarcoma of the Kidney Survivors* | `Clear Cell Sarcoma of the Kidney Survivors`、`Acquired Solitary Kidney in Childhood`、`Anthracycline Cardiotoxicity`、`Late CNS Relapse Surveillance` | `Observational Follow-Up (Schwartz eGFR, Cystatin C, UACR, 24h ABPM, Echo GLS, Brain MRI & Whole-Spine X-ray)` | `N/A` · `OBSERVATIONAL` | **中国多中心** (`hasChinaSite: true`) | **入组**：已完成根治性肾切除及一线放化疗的 0–18 岁 CCSK 患儿，系统随访结疗后 10 年内孤立肾代偿肥大、微量白蛋白尿、肾性高血压、心脏 GLS 应变与远期脑实质 MRI 监测 |

---

### 5.2 临床试验粗筛纯函数规范（`public/trial-match.js` & `prototypes/v0.1/trial-match.js`）

`@ccsk-builder` 实现 `trial-match.js` 时，必须挂载到 `globalThis.TRIAL_MATCH`（并同时兼容 `globalThis.CcskTrialMatch`），严格满足以下 **6 条硬性契约**（直接对齐 `test/trial-match.test.mjs`）：

1. **疾病相关性正则（硬性条件 `hard: true`）**：
   ```js
   var RELEVANT = /clear\s+cell\s+sarcoma\s+of\s+(?:the\s+)?kidney|\bccsk\b|bcor[-\s]?itd|bcor\s+exon\s*15|ywhae[-\s:]*(?:nutm2|fam22)|t\(10;17\)|aren0321|siop[-\s]?rtsg|umbrella.*renal|high[-\s]?risk\s+renal\s+tumou?r|pediatric\s+renal\s+sarcoma|bone[-\s]?metastasizing\s+renal|肾透明细胞肉瘤|透明细胞肉瘤.*肾|儿童高危肾脏肿瘤|小儿肾脏肉瘤/i
   ```
   若 `!facts.isCcskSpecific && !RELEVANT.test(haystack)`，该硬性条目判 `state: '✕', hard: true`。
2. **受试人群红线（健康志愿者 / 预防性疫苗硬性排除 `hard: true`）**：
   - 当 `facts.healthyVolunteers === true`，或标题/适应症命中 `/healthy\s+(volunteer|participant|female|male|adult|child|subject|women|men)s?|健康(人群|志愿者|受试者|儿童)/i`，或命中预防性疫苗研究（`/vaccin|疫苗/i` 且含 `/immunogenicity|prophylactic|preventive|phase\s*1\s*healthy|免疫原性|预防性/i` 且不含 `/therapeutic|treatment of|sarcoma|ccsk|kidney\s+tumor|治疗性/i`）时：
   - 推入硬性失败项 `{ state: '✕', hard: true, label: '受试人群为儿童肾透明细胞肉瘤（CCSK）患者（非健康人群 / 预防性疫苗试验）', ... }`；
   - **`score()` 必须直接返回 `{ pct: 0, tier: '硬性条件不满足', ... }`**！
3. **研究类型（`prefs.type`）与地区偏好（`prefs.region === 'china'`）**：
   - 对照 `INTERVENTIONAL` / `OBSERVATIONAL` 与 `facts.hasChinaSite`。
4. **肾透明细胞肉瘤分子亚型与治疗场景精准偏好（`prefs.subtype`）**：
   - `'ccsk_bcor_frontline'`：匹配初治 `BCOR-ITD` / COG AREN0321 Regimen I 与 10.8 Gy 侧腹放疗（`bcor|aren0321|regimen\s+i\b|flank|frontline|newly\s+diagnosed|初诊|一线`）；
   - `'ccsk_ywhae_umbrella'`：匹配 `YWHAE::NUTM2` `t(10;17)` 融合或 SIOP-RTSG UMBRELLA 高危 AVD/ICE 方案（`ywhae|nutm2|fam22|t\(10;17\)|siop|umbrella|\bice\b|高危`）；
   - `'ccsk_relapse_brain_bone'`：匹配脑实质复发/骨转移挽救、靶向 TKI+VIT 或塞替派 HDCT/ASCT 自体移植（`relapsed|refractory|brain\s+relapse|bone\s+metasta|thiotepa|hdct|asct|stem\s+cell|anlotinib|pazopanib|irinotecan|temozolomide|复发|脑实质|骨转移|移植`）；
   - `'ccsk_solitary_kidney_survivor'`：匹配单侧肾切除后孤立肾功能、动态血压与心脏远期随访队列（`survivor|solitary\s+kidney|egfr|cystatin|ambulatory\s+blood\s+pressure|cardiotoxicity|strain|observational|孤立肾|幸存者|随访队列`）。
5. **待确认项（`state: '?'`）与分母规则**：
   - 实时招募与入排资格（如实测孤立肾 GFR、LVEF、既往蒽环累积量）始终推入 `state: '?'`（不计入已对照分母 `checked`）；
   - 已对照项 `checked < 2` 且无硬性失败时，`pct: null, tier: '需补充信息'`。
6. **`score` 函数双调用签名兼容**：
   - 无论调用方传入 `TRIAL_MATCH.score(facts, prefs)`，还是传入 `TRIAL_MATCH.score(TRIAL_MATCH.items(facts, prefs))`，均能自动识别并返回包含 `{ items, pct, tier, ok, matched, m, checked, unknown, reason, note }` 的统一结果对象！

---

## 6. 双演示患儿档案（供 SQLite 种子与 `prototypes/v0.1/demo-data.js` 落地）

1. **档案 A：`profile-a` · 林沐阳（2 岁 8 个月男童 · 模拟档案 A）**
   - **诊断与分子病理**：右肾透明细胞肉瘤经典型（Classic Clear Cell Sarcoma of the Kidney, WHO 5th），原发右肾髓质肿块 `7.2 × 6.0 × 5.8 cm`；镜下见典型索细胞、毛玻璃样空泡核与「鸡爪样」分支毛细血管网；免疫组化：**`BCOR(弥漫强+)`**、**`Cyclin D1(弥漫强+)`**、`TLE1(+)`、`NGFR(+)`、**`WT1(-)`**、**`PAX8(-)`**、**`CD34(瘤细胞-，仅毛细血管网内皮+)`**、`INI1(核表达保留+)`、`Ki-67(35%)`；靶向二代测序检出 **`BCOR` 第 15 号外显子内部串联重复（`BCOR-ITD` c.5210_5305dup / p.L1737_R1768dup，96 bp 框内串联重复）阳性**，`YWHAE` 与 `TP53` 野生型；围术期血浆 `BCOR-ITD` ctDNA 基线丰度 `6.40%`。
   - **分期原话**：初诊未行术前穿刺活检，一期行开腹**右肾根治性切除术 + 右肾门及下腔静脉旁/腔主间区域淋巴结系统采样（共采样 9 枚淋巴结，`0/9` 枚阳性，`N0`，满足 `≥7 枚` 质控红线）**；包膜无破裂播散，手术切缘及输尿管/血管断端均阴性（`R0`），但连续肾窦切片证实**肿瘤微突破肾被膜并伴肾窦小静脉脉管受累（`Renal sinus vascular invasion positive`）**；基线胸部 CT、全身 ⁹⁹ᵐTc-MDP 骨显像及头颅增强 MRI 均阴性 → **COG Stage II（`N0 [0/9]`，`R0`，因肾窦血管受累定为 II 期）**。
   - **治疗与随访主线**：
     1) **术后第 8 天启动右侧腹部瘤床调强放疗（IMRT `10.8 Gy / 6 f`）**：将相邻 T11–L3 全椎体对称均质包入靶区预防远期脊柱侧弯，左侧健存孤立肾平均受照剂量仅 `0.9 Gy`。
     2) **COG AREN0321 Regimen I 全身强化化疗（24 周，VDC / CE 交替）**：多柔比星总累积 `225 mg/m²` 全程按 10:1 联用右雷佐生护心；第 6 周环磷酰胺强化周期一过性 `1 级` 镜下血尿经美司钠追加至 120% 及大水化 48h 消退，长春新碱期间 `1 级` 轻度跟腱反射减弱与便秘经乳果糖平稳调理。
     3) **分子清零与孤立肾良性代偿**：第 15 周起血浆 `BCOR-ITD` ctDNA 彻底清零（`0.00%`），结疗及结疗后 2 个月（`2026-11`）头颅增强 MRI 与骨骼影像维持 `0 级` 无转移；左侧健存孤立肾长径从 `66.0 mm` 良性代偿肥大至 `75.0 mm`，改良 Schwartz `eGFR 114.8 mL/min/1.73m²`、胱抑素 C `0.75 mg/L`、`UACR 11.5 mg/g`、收缩压百分位 `53 P%`；心脏超声 `LVEF 66%`、`GLS 20.8%`，脊柱笔直对称，`Lansky 100 分`，已贴妥「左侧孤立肾·禁用布洛芬等 NSAIDs」家庭护肾卡。

2. **档案 B：`profile-b` · 沈知夏（4 岁 6 个月女童 · 模拟档案 B）**
   - **诊断与分子病理**：左肾透明细胞肉瘤黏液-上皮样混合亚型（Myxoid-Epithelioid CCSK），初诊左肾巨块 `8.8 × 7.5 cm` 伴左髋轻度跛行；经后腹膜途径同轴粗针穿刺病理：IHC 示 **`Cyclin D1(弥漫强+ >95%)`**、`BCOR(局灶弱+)`、`NGFR(+)`、`WT1(-)`、`PAX8(-)`、`CD34(-)`、`INI1(保留+)`；FISH 与 RNA-seq 确诊罕见分子亚型 **`t(10;17)(q22;p13)` `YWHAE::NUTM2B`（exon 5 :: exon 2）融合基因阳性**（`BCOR-ITD` 阴性，示范 RNA-seq 破除 `BCOR` IHC 局灶弱阳诊断陷阱的决定性价值！），血浆 `YWHAE::NUTM2B` 融合 ctDNA 基线丰度 `11.20%`。
   - **分期原话**：首诊 ¹⁸F-FDG PET-CT 与全身弥散 WB-MRI 显示**左髂骨翼孤立性溶骨转移灶（`1.6 cm`，SUVmax `6.8`）**，胸部螺旋 CT 与头颅增强 MRI 均阴性 → **SIOP-RTSG UMBRELLA Stage IV（孤立骨转移 · 高危组织学组 High-Risk）**。
   - **治疗与随访主线**：
     1) **SIOP 术前 6 周 AVD 新辅助缩瘤 + 延期左肾根治性切除术**：新辅助后左肾肿块缩至 `5.2 cm`、左髂骨骨痛完全消失；行延期开腹左肾根治性切除 + 腹主动脉旁淋巴结系统清扫（**共采样 11 枚区域淋巴结，`2/11` 枚见化疗后坏死及少量残余瘤细胞 `N+`，手术切缘 `R0`，SIOP 局部 Stage III / 总分期 Stage IV**）。
     2) **术后 SIOP UMBRELLA 高危强化方案（ICE 异环磷酰胺+卡铂+依托泊苷 与 CVD 交替，共 34 周）+ 左侧腹部 `10.8 Gy`（含全椎体对称照射）+ 左髂骨孤立转移灶 `25.2 Gy` 精确巩固放疗**（并完成自体干细胞动员储备评估以备 HDCT/ASCT）。
     3) **肾小管/神经精细护航与全面缓解**：ICE 强化中期（`2026-06`）捕捉到轻度近端肾小管失磷（血磷 `1.06 mmol/L`）与微量白蛋白尿（`UACR 38.0 mg/g`）及 `2 级` 长春新碱左足背屈无力，及时予以口服中性磷酸盐补充、按实测 GFR 精准滴定卡铂 AUC 及配戴夜间踝足矫形器（AFO）康复；至 `2026-11` 全疗程结疗时，左髂骨转移灶完全成骨硬化且 PET 代谢阴性（`BONE_BRAIN_MET_GRADE` 从 `3 级` 降至 `0 级`），头颅增强 MRI 持续阴性，血浆 `YWHAE::NUTM2B` ctDNA 彻底清零（`0.00%`），右侧孤立肾代偿长径增至 `83.5 mm`、`eGFR 98.6 mL/min/1.73m²`、血磷回升至 `1.45 mmol/L`、`UACR 16.0 mg/g`，步态完全恢复（`VCR_NEURO_GRADE 0 级`），`Lansky 100 分` 返园，进入每 3–6 个月头颅增强 MRI + 孤立肾四维随访期。
