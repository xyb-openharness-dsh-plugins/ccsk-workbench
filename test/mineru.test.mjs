import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Workbench } from '../dsh/workbench.js'
import { parseLocalText, extractObservationCandidates } from '../dsh/mineru.js'

test('MinerU 本机解析抽取儿童肾透明细胞肉瘤 CCSK 指标候选并核对入库与去重', () => {
  const sample = '2026-11-27\nBCOR ctDNA: 0.00 %\n血肌酐: 31 μmol/L\nSchwartz eGFR: 114.8 mL/min/1.73m²\n对侧健肾长径: 75.0 mm'
  const parsed = parseLocalText(sample)
  assert.ok(parsed.length >= 4)
  const cands = extractObservationCandidates(sample)
  assert.ok(cands.some((c) => c.payload.metricCode === 'BCOR_CTDNA_VAF' && c.payload.valueNum === 0))
  assert.ok(cands.some((c) => c.payload.metricCode === 'EGFR_SCHWARTZ' && c.payload.valueNum === 114.8))

  const dir = mkdtempSync(join(tmpdir(), 'ccsk-mineru-'))
  const wb = new Workbench({ root: dir })
  try {
    wb.open()
    const imp = wb.mineruImport({ profileKey: 'profile-a', files: [{ name: 'lab.txt', size: 120 }] })
    assert.equal(imp.ok, true)
    const ext = wb.mineruExtractLocal({ batchRowId: imp.batchRowId, name: 'lab.txt', text: sample })
    assert.ok(ext.candidates.length >= 4)
    const ids = ext.candidates.map((c) => c.candidateId)
    const ver = wb.mineruVerify({ profileKey: 'profile-a', acceptIds: ids })
    assert.equal(ver.ok, true)
    assert.ok(ver.accepted.length >= 4)
  } finally {
    wb.close()
    rmSync(dir, { recursive: true, force: true })
  }
})
