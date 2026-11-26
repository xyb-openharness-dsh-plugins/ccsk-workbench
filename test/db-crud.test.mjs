import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, seedDemoData, readBootstrap, createSubject, deleteSubject, addRecord, saveHospital } from '../lib/db.mjs'

test('SQLite 演示播种、建档、新增儿童肾透明细胞肉瘤 CCSK 记录与删档闭环', () => {
  const db = openStore(':memory:')
  try {
    const seeded = seedDemoData(db)
    assert.equal(seeded.skipped, false)
    assert.equal(seeded.profiles, 2)

    const boot = readBootstrap(db)
    assert.equal(boot.METRIC_GROUPS.length, 9)
    assert.ok(boot.METRIC_DEFS.length >= 21)
    assert.equal(boot.profiles[0].id, 'profile-a')
    assert.ok(boot.profiles[0].pathology.whoSubtypeText.includes('肾透明细胞肉瘤'))

    const created = createSubject(db, { name: '小清', ageYears: 3, tag: 'BCOR-ITD COG Stage II', primarySite: '右肾髓质', histologyText: 'BCOR+/Cyclin D1+/WT1- 肾透明细胞肉瘤' })
    assert.equal(created.ok, true)

    const r1 = addRecord(db, { kind: 'lab', profileKey: created.profileKey, payload: { metricKey: 'BCOR_CTDNA_VAF', value: 0.12, unit: '%' } })
    assert.equal(r1.ok, true)
    const r2 = addRecord(db, { kind: 'treatment', profileKey: created.profileKey, payload: { courseKind: 'cog_aren0321_regimen_i', title: 'Regimen I VDC', startDate: '2026-11-20' } })
    assert.equal(r2.ok, true)
    const r3 = addRecord(db, { kind: 'solitary_kidney', profileKey: created.profileKey, payload: { egfrSchwartz: 108.5, contraKidneyLenMm: 74.0 } })
    assert.equal(r3.ok, true)
    const r4 = saveHospital(db, { profileKey: created.profileKey, name: '儿童医院', dept: '儿童肿瘤外科' })
    assert.equal(r4.ok, true)

    const del = deleteSubject(db, created.profileKey)
    assert.equal(del.ok, true)
  } finally {
    closeStore(db)
  }
})
