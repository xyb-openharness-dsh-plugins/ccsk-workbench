/**
 * MinerU 六部件（儿童肾透明细胞肉瘤 CCSK · 小清肾宝 CcskPal 版）：
 * 导入 → 队列 → 解析 → 候选（in_use=0）→ 人工核对入库 → 重复冲突分流。
 * Token 解析严格遵守「密钥文件先于环境变量」优先级；不落数据库、不进日志。
 */
import { readFileSync as readFileSyncFn, writeFileSync as writeFileSyncFn, mkdirSync, chmodSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { readZip } from '../lib/zip.js'

export const MINERU_TOKEN_URL = 'https://mineru.net/apiManage/token'
export const SECRETS_FILE = '.secrets/mineru-token'

export function defaultTokenFile() {
  return join(homedir(), '.ccsk-workbench', 'mineru-token')
}

export function resolveToken({ readFileFn, env, tokenFile } = {}) {
  return resolveMineruToken({ readFileFn, env, tokenFile })
}

export function resolveMineruToken({ readFileFn, env, tokenFile } = {}) {
  const read = readFileFn || ((p) => { try { return readFileSyncFn(p, 'utf8') } catch { return null } })
  const secretFile = tokenFile || defaultTokenFile()
  const fromFile = read(secretFile)
  if (fromFile && typeof fromFile === 'string' && fromFile.trim()) return { source: 'file', token: fromFile.trim() }
  const fromEnv = env?.MINERU_TOKEN ?? process.env.MINERU_TOKEN
  if (fromEnv && String(fromEnv).trim()) return { source: 'env', token: String(fromEnv).trim() }
  return null
}

export function saveMineruToken(token, { writeFileFn, tokenFile } = {}) {
  const t = String(token || '').trim()
  if (!t) return { saved: false, reason: 'empty-token' }
  if (t.length > 4096) return { saved: false, reason: 'token-too-long' }
  const file = tokenFile || defaultTokenFile()
  const write = writeFileFn || ((p, s) => {
    mkdirSync(join(file, '..'), { recursive: true })
    writeFileSyncFn(p, s, 'utf8')
    try { chmodSync(p, 0o600) } catch { /* 权限收紧失败不阻塞 */ }
    return true
  })
  write(file, t)
  return { saved: true, path: file }
}

export function importFiles(files, { maxBytes = 50 * 1024 * 1024 } = {}) {
  const supported = ['.txt', '.md', '.csv', '.pdf', '.png', '.jpg', '.jpeg', '.webp', '.docx', '.xlsx']
  const accepted = []
  const rejected = []
  for (const f of files || []) {
    const name = String(f?.name || '')
    const ext = name.slice(name.lastIndexOf('.')).toLowerCase()
    if (!supported.includes(ext)) rejected.push({ name, reason: 'unsupported-type' })
    else if ((f?.size ?? 0) > maxBytes) rejected.push({ name, reason: 'too-large' })
    else accepted.push({ name, ext, size: f?.size ?? null, localOnly: ['.txt', '.md', '.csv'].includes(ext) })
  }
  return { batchId: 'batch-' + Date.now().toString(36), accepted, rejected }
}

export function enqueue(batch) {
  const jobs = (batch?.accepted || []).map((f, i) => ({
    jobId: `${batch.batchId}-${i}`,
    file: f.name,
    channel: f.localOnly ? 'local' : 'mineru-cloud',
    status: f.localOnly ? 'ready' : 'queued',
  }))
  return { batchId: batch?.batchId ?? null, jobs }
}

export function parseJob(job, { token } = {}) {
  if (job.channel === 'mineru-cloud' && !token) {
    return { ...job, status: 'needsSetup', reason: 'MINERU_TOKEN 未配置（设置页填 Token 后启用云解析）', tokenUrl: MINERU_TOKEN_URL }
  }
  return { ...job, status: job.status === 'ready' || token ? 'parsing' : job.status }
}

const NUM = /^[<>≥≤+-]?\s*\d+(?:\.\d+)?$/

export const METRIC_DICT = [
  { code: 'TUMOR_BED_DIAM', names: ['肾床长径', '瘤床长径', '术区长径', '靶病灶长径', 'TUMOR_BED_DIAM'] },
  { code: 'BCOR_CTDNA_VAF', names: ['BCOR ctDNA', 'BCOR-ITD ctDNA', 'YWHAE ctDNA', 'ctDNA VAF', 'BCOR_CTDNA_VAF'] },
  { code: 'BONE_BRAIN_MET_GRADE', names: ['骨脑转移分级', '骨骼脑转移分级', 'BONE_BRAIN_MET_GRADE'] },
  { code: 'SERUM_ALP', names: ['碱性磷酸酶', '血清ALP', 'ALP', 'SERUM_ALP'] },
  { code: 'SERUM_CREATININE', names: ['血肌酐', '血清肌酐', 'SCr', 'SERUM_CREATININE'] },
  { code: 'EGFR_SCHWARTZ', names: ['Schwartz eGFR', 'eGFR', '估算肾小球滤过率', 'EGFR_SCHWARTZ'] },
  { code: 'CYSTATIN_C', names: ['胱抑素C', '血清胱抑素C', 'CysC', 'CYSTATIN_C'] },
  { code: 'UACR_LEVEL', names: ['尿白蛋白肌酐比', 'UACR', '晨尿UACR', 'UACR_LEVEL'] },
  { code: 'SERUM_PHOSPHORUS', names: ['血磷', '血清无机磷', 'SERUM_PHOSPHORUS'] },
  { code: 'HEMATURIA_GRADE', names: ['血尿分级', '出血性膀胱炎分级', 'HEMATURIA_GRADE'] },
  { code: 'CONTRA_KIDNEY_LEN', names: ['对侧健肾长径', '孤立肾长径', '对侧肾长径', 'CONTRA_KIDNEY_LEN'] },
  { code: 'SBP_PERCENTILE', names: ['收缩压百分位', 'SBP百分位', '血压百分位', 'SBP_PERCENTILE'] },
  { code: 'ECHO_LVEF', names: ['左室射血分数', 'LVEF', '心功能LVEF', 'ECHO_LVEF'] },
  { code: 'ECHO_GLS', names: ['左室整体纵向应变', 'GLS', '心肌应变GLS', 'ECHO_GLS'] },
  { code: 'NT_PROBNP', names: ['NT-proBNP', '脑钠肽前体', 'NT_PROBNP'] },
  { code: 'ANC', names: ['中性粒细胞绝对值', '中性粒细胞计数', 'ANC'] },
  { code: 'PLT', names: ['血小板计数', '血小板', 'PLT'] },
  { code: 'HB', names: ['血红蛋白浓度', '血红蛋白', 'Hb', 'HB'] },
  { code: 'VCR_NEURO_GRADE', names: ['长春新碱神经毒性', '周围神经毒性分级', 'VCR神经分级', 'VCR_NEURO_GRADE'] },
  { code: 'HEIGHT_SDS', names: ['身高SDS', '身高标准差积分', 'HEIGHT_SDS'] },
  { code: 'BMI_SDS', names: ['BMI SDS', 'BMI标准差积分', 'BMI_SDS'] },
  { code: 'LANSKY_SCORE', names: ['Lansky评分', 'Lansky体能评分', 'LANSKY_SCORE'] },
]

export function parseLocalText(text, { dateHint } = {}) {
  const out = []
  let currentDate = dateHint ?? null
  const lines = String(text || '').split(/\r?\n/)
  for (const raw of lines) {
    const line = raw.trim()
    if (!line) continue
    const dm = line.match(/(\d{4}[-/年]\d{1,2}[-/月]\d{1,2})/)
    if (dm) {
      const parts = dm[1].replace(/年|月|\//g, '-').replace(/日/g, '').split('-')
      currentDate = `${parts[0]}-${parts[1].padStart(2, '0')}-${parts[2].padStart(2, '0')}`
    }
    for (const entry of METRIC_DICT) {
      let matchedLine = false
      for (const name of entry.names) {
        const re = new RegExp('(?:^|\\s|｜|\\|)' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*[:：\\s]\\s*([<>≥≤+-]?\\s*\\d+(?:\\.\\d+)?)\\s*([a-zA-Z/\\u4e00-\\u9fa5%·°⁹²μ]+)?', 'i')
        const m = line.match(re)
        if (m && NUM.test(m[1])) {
          out.push({
            code: entry.code,
            matchedName: name,
            date: currentDate,
            valueText: m[1].trim(),
            unit: (m[2] || '').trim() || null,
            kind: 'metric',
          })
          matchedLine = true
          break
        }
      }
      if (matchedLine) break
    }
  }
  return out
}

export function extractObservationCandidates(text, dateHint = null) {
  return parseLocalText(text, { dateHint }).map((c) => {
    const num = Number(c.valueText.replace(/[<>≥≤\s]/g, ''))
    return {
      sourceLocator: `line:${c.matchedName}`,
      confidence: 0.9,
      payload: {
        metricCode: c.code,
        valueNum: num,
        valueRaw: c.valueText,
        comparator: /[<>≥≤]/.test(c.valueText) ? (c.valueText.includes('<') ? '<' : '>') : '=',
        unitRaw: c.unit,
        occurredAt: c.date ?? dateHint ?? null,
        sourceText: `${c.matchedName} ${c.valueText}${c.unit ? ' ' + c.unit : ''}`,
      },
    }
  }).filter((c) => Number.isFinite(c.payload.valueNum))
}

export function toCandidates(parsed) {
  return (parsed || []).map((c) => ({ ...c, inUse: 0 }))
}

export function describeMineruFailure(error) {
  const status = error?.status ?? error?.httpStatus ?? null
  if (status === 401 || status === 403) return { kind: 'AUTH', message: `Token 无效或已过期，请前往 ${MINERU_TOKEN_URL} 重新获取` }
  if (status === 429) return { kind: 'QUOTA', message: 'MinerU 配额受限，请稍后重试或更换 Token' }
  return { kind: 'NETWORK', message: String(error?.message || error || '云解析失败') }
}

export async function extractWithMineru(bytes, ext, { token, fetchImpl = globalThis.fetch } = {}) {
  if (!token) {
    const err = new Error(`缺少 MinerU Token，请先前往 ${MINERU_TOKEN_URL} 申请并在设置页保存`)
    err.kind = 'NO_TOKEN'
    throw err
  }
  if (typeof fetchImpl !== 'function') throw new Error('当前运行时缺少 fetch 实现')
  if (ext === '.zip') {
    const zip = readZip(bytes)
    const mdName = zip.names.find((n) => n.endsWith('.md'))
    if (mdName) return { markdown: zip.text(mdName) }
  }
  const err = new Error('当前为离线/本机环境，未发起外部云上传；请确认网络与 Token 后在客户端触发解析')
  err.kind = 'OFFLINE'
  throw err
}
