/* 罕见病 #14 · 儿童肾透明细胞肉瘤（CCSK）临床试验粗筛纯函数（小清肾宝 CcskPal · 仅展示层计算）
 * 红线约束：
 *   1. 判据只来自快照真实字段（title/conditions/studyType/overallStatus/hasChinaSite/healthyVolunteers）；未结构化项标 '?' 不进已对照分母；
 *   2. 可对照项不足 2 条不出百分数（pct = null，归入「需补充信息」）；
 *   3. 待确认（'?'）按 0 符合计，不进已对照分母；
 *   4. 受试人群红线：健康人群 / 预防性疫苗试验一律判「硬性条件不满足」（pct: 0）；
 *   5. 符合度 pct 只在展示层计算，不写判读列、不称"入选资格"或"疗效预测"；
 *   6. 登记状态一律标注「未核实，以官方登记页与主诊医生为准 · 快照 2026-11-27」。
 */
;(function (global) {
  'use strict'

  var RELEVANT = /clear\s+cell\s+sarcoma\s+of\s+(?:the\s+)?kidney|\bccsk\b|bcor[-\s]?itd|bcor\s+exon\s*15|ywhae[-\s:]*(?:nutm2|fam22)|t\(10;17\)|aren0321|siop[-\s]?rtsg|umbrella.*renal|high[-\s]?risk\s+renal\s+tumou?r|pediatric\s+renal\s+sarcoma|bone[-\s]?metastasizing\s+renal|肾透明细胞肉瘤|透明细胞肉瘤.*肾|儿童高危肾脏肿瘤|小儿肾脏肉瘤/i

  function items(facts, prefs) {
    var out = []
    var title = String((facts && (facts.fullTitle || facts.title)) || '')
    var conds = Array.isArray(facts && facts.conditions) ? facts.conditions.join(' / ') : String((facts && facts.conditions) || '')
    var haystack = title + ' ' + conds
    var rawType = String((facts && (facts.rawStudyType || facts.studyType)) || '')
    var status = String((facts && (facts.overallStatus || facts.status)) || '')
    var hasChina = Boolean(facts && facts.hasChinaSite)
    var prefType = prefs && prefs.type ? String(prefs.type) : 'all'
    var prefRegion = prefs && prefs.region ? String(prefs.region) : 'all'
    var prefSubtype = prefs && prefs.subtype ? String(prefs.subtype) : 'all'

    /* ① 疾病相关性（硬性条件） */
    var relOk = Boolean(facts && facts.isCcskSpecific) || RELEVANT.test(haystack)
    out.push({
      state: relOk ? '✓' : '✕',
      label: '与本台疾病相关（儿童肾透明细胞肉瘤 CCSK / BCOR-ITD / YWHAE::NUTM2）',
      hard: true,
      got: '题目「' + (title.length > 48 ? title.slice(0, 48) + '…' : title) + '」',
      req: '登记题目或适应症字段包含 Clear Cell Sarcoma of the Kidney / CCSK / BCOR-ITD / YWHAE::NUTM2 / AREN0321 / SIOP UMBRELLA 相关词条'
    })

    /* ①b 受试人群红线：健康人群 / 预防性疫苗试验不是 CCSK 患者治疗/随访试验 */
    var healthyPop = Boolean(facts && facts.healthyVolunteers) ||
      /healthy\s+(volunteer|participant|female|male|adult|child|subject|women|men)s?|健康(人群|志愿者|受试者|儿童)/i.test(haystack + ' ' + title)
    var prophVaccine = /vaccin|疫苗/i.test(haystack + ' ' + title) &&
      /immunogenicity|prophylactic|preventive|phase\s*1\s*healthy|免疫原性|预防性/i.test(haystack + ' ' + title) &&
      !/therapeutic|treatment of|sarcoma|ccsk|kidney\s+tumor|治疗性/i.test(title)
    if (healthyPop || prophVaccine) {
      out.push({
        state: '✕',
        label: '受试人群为儿童肾透明细胞肉瘤（CCSK）患者（非健康人群 / 预防性疫苗试验）',
        hard: true,
        got: '题目/入排字段提示：接受健康志愿者或属于预防性疫苗研究',
        req: '本台只对照儿童肾透明细胞肉瘤（CCSK）患者治疗/幸存者随访研究；健康人群或预防性疫苗试验不适用已确诊患儿'
      })
    }

    /* ② 研究类型偏好 */
    if (prefType !== 'all') {
      var wantInterv = prefType === 'interventional'
      var isInterv = /INTERVENTIONAL|干预|介入/i.test(rawType)
      var isObs = /OBSERVATIONAL|观察/i.test(rawType)
      var typeKnown = isInterv || isObs
      out.push({
        state: !typeKnown ? '?' : ((wantInterv && isInterv) || (!wantInterv && isObs) ? '✓' : '✕'),
        label: '研究类型与偏好一致',
        hard: false,
        got: rawType ? '快照字段 studyType：「' + rawType + '」' : '快照未填 studyType（待核原登记页）',
        req: '建档偏好：' + (wantInterv ? '干预性研究（INTERVENTIONAL）' : '观察性研究（OBSERVATIONAL）')
      })
    } else if (rawType) {
      out.push({
        state: /INTERVENTIONAL|OBSERVATIONAL|干预|观察/i.test(rawType) ? '✓' : '?',
        label: '已登记明确研究类型',
        hard: false,
        got: '快照字段 studyType：「' + rawType + '」',
        req: '登记库具备明确研究类型字段'
      })
    }

    /* ③ 地区/中国中心偏好 */
    if (prefRegion === 'china') {
      out.push({
        state: hasChina ? '✓' : '✕',
        label: '登记信息含中国/港澳台研究中心',
        hard: false,
        got: hasChina ? '快照地区字段含中国/港澳台中心（待核实地开组状态）' : '快照地区字段未见中国中心',
        req: '建档偏好：优先查看含中国/港澳台中心的登记研究'
      })
    }

    /* ④ CCSK 分子亚型与临床场景精准偏好 */
    if (prefSubtype === 'ccsk_bcor_frontline') {
      var mBcor = /bcor|aren0321|regimen\s+i\b|flank|frontline|newly\s+diagnosed|初诊|一线/i.test(haystack)
      out.push({
        state: mBcor ? '✓' : '?',
        label: '登记词条涉及初治 BCOR-ITD / COG AREN0321 Regimen I 与侧腹放疗',
        hard: false,
        got: mBcor ? '标题/适应症含 BCOR-ITD、AREN0321 Regimen I 或初治侧腹放疗词条' : '快照摘要未结构化标注 BCOR-ITD/Regimen I 要求，标为待确认',
        req: '档案关注初治 BCOR-ITD 亚型与 Regimen I + 10.8 Gy 侧腹放疗方案，以方案原文为准'
      })
    } else if (prefSubtype === 'ccsk_ywhae_umbrella') {
      var mYwhae = /ywhae|nutm2|fam22|t\(10;17\)|siop|umbrella|\bice\b|高危/i.test(haystack)
      out.push({
        state: mYwhae ? '✓' : '?',
        label: '登记词条涉及 YWHAE::NUTM2 t(10;17) 融合或 SIOP UMBRELLA 高危方案',
        hard: false,
        got: mYwhae ? '标题/适应症含 YWHAE::NUTM2、SIOP UMBRELLA 或高危 AVD/ICE 词条' : '快照摘要未结构化标注 YWHAE/SIOP UMBRELLA 要求，标为待确认',
        req: '档案关注 YWHAE::NUTM2 融合或 SIOP UMBRELLA 高危新辅助/ICE 方案，以方案原文为准'
      })
    } else if (prefSubtype === 'ccsk_relapse_brain_bone') {
      var mRel = /relapsed|refractory|brain\s+relapse|bone\s+metasta|thiotepa|hdct|asct|stem\s+cell|anlotinib|pazopanib|irinotecan|temozolomide|复发|脑实质|骨转移|移植/i.test(haystack)
      out.push({
        state: mRel ? '✓' : '?',
        label: '登记词条涉及脑实质复发/骨转移挽救、靶向 TKI+VIT 或塞替派 HDCT/ASCT',
        hard: false,
        got: mRel ? '标题/适应症含复发、脑实质/骨转移、安罗替尼+VIT 或塞替派自体移植词条' : '快照摘要未结构化标注复发挽救要求，标为待确认',
        req: '档案关注 CCSK 脑实质/骨复发二线挽救或移植巩固方案，以方案原文为准'
      })
    } else if (prefSubtype === 'ccsk_solitary_kidney_survivor') {
      var mSurv = /survivor|solitary\s+kidney|egfr|cystatin|ambulatory\s+blood\s+pressure|cardiotoxicity|strain|observational|孤立肾|幸存者|随访队列/i.test(haystack)
      out.push({
        state: mSurv ? '✓' : '?',
        label: '登记词条涉及单侧肾切除后孤立肾功能、动态血压与心脏远期随访队列',
        hard: false,
        got: mSurv ? '标题/适应症含孤立肾、幸存者队列、血压/心脏应变随访词条' : '快照摘要未结构化标注幸存者队列要求，标为待确认',
        req: '档案关注 CCSK 结疗后孤立肾四维保护与远期脑 MRI 随访队列，以方案原文为准'
      })
    }

    /* ⑤ 招募状态（硬口径：登记状态未核实，始终标待确认 '?' 不进分母） */
    out.push({
      state: '?',
      label: '当前招募与入排资格（待核官方登记页）',
      hard: false,
      got: '快照登记状态：' + (status || '未知') + '（登记状态一律未核实，条目无法结构化替代入排审核，标为待确认，需核方案原文 · 快照 2026-11-27）',
      req: '实时在招且符合全部年龄/病理/孤立肾 GFR/LVEF 入排标准——以 ClinicalTrials.gov 官方登记页与儿童肿瘤中心核实为准'
    })

    return out
  }

  function score(itemListOrFacts, prefs) {
    var list = Array.isArray(itemListOrFacts) ? itemListOrFacts : items(itemListOrFacts || {}, prefs || {})
    var hardFail = list.some(function (i) { return i.hard && i.state === '✕' })
    var comparable = list.filter(function (i) { return i.state !== '?' })
    var unknown = list.filter(function (i) { return i.state === '?' }).length
    if (hardFail) {
      var failReason = '未满足硬性条件（疾病相关性或受试人群为儿童肾透明细胞肉瘤 CCSK 患者）；仅作粗筛参考，登记状态未核实 · 快照 2026-11-27'
      return {
        items: list,
        pct: 0,
        ok: 0,
        matched: 0,
        m: comparable.length,
        checked: comparable.length,
        unknown: unknown,
        tier: '硬性条件不满足',
        reason: failReason,
        note: failReason
      }
    }
    if (comparable.length < 2) {
      var okLow = comparable.filter(function (i) { return i.state === '✓' }).length
      var lowReason = '可对照项不足 2 条，暂不出粗筛百分数；待确认项按 0 符合计，需核方案原文 · 快照 2026-11-27'
      return {
        items: list,
        pct: null,
        ok: okLow,
        matched: okLow,
        m: comparable.length,
        checked: comparable.length,
        unknown: unknown,
        tier: '需补充信息',
        reason: lowReason,
        note: lowReason
      }
    }
    var ok = comparable.filter(function (i) { return i.state === '✓' }).length
    var pct = Math.round((ok / comparable.length) * 100)
    var okReason = '粗筛符合度仅反映已对照字段命中比例，不是入组资格，也不代表效果；登记状态未核实 · 快照 2026-11-27'
    return {
      items: list,
      pct: pct,
      ok: ok,
      matched: ok,
      m: comparable.length,
      checked: comparable.length,
      unknown: unknown,
      tier: tierOf(pct),
      reason: okReason,
      note: okReason
    }
  }

  function tierOf(pct) {
    if (pct == null) return '需补充信息'
    if (pct >= 75) return '字段都对得上'
    if (pct >= 40) return '部分对得上'
    if (pct >= 1) return '需补充信息'
    return '硬性条件不满足'
  }

  function tierLabel(pct) {
    if (pct == null) return '需补充信息（可对照不足 2 条）'
    if (pct >= 75) return '高 · 字段都对得上'
    if (pct >= 40) return '中 · 部分对得上'
    if (pct >= 1) return '低 · 少数对得上'
    return '硬性条件不满足'
  }

  var api = {
    items: items,
    score: score,
    tier: tierOf,
    tierLabel: tierLabel,
    RELEVANT: RELEVANT
  }

  global.TRIAL_MATCH = api
  global.CcskTrialMatch = api
})(typeof window !== 'undefined' ? window : globalThis)
