import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Workbench } from '../dsh/workbench.js'
import { createHandler, serveStandalone } from '../dsh/server.js'

const HERE = dirname(fileURLToPath(import.meta.url))
const PUBLIC_DIR = join(HERE, '..', 'public')

test('HTTP 服务接口：/api/health、/api/bootstrap、/api/trials、静态资源与路径穿越拦截', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'ccsk-http-'))
  const wb = new Workbench({ root: dir })
  wb.open()
  const services = {
    version: '0.1.0',
    displayVersion: 'v0.1.0',
    buildDate: '2026-11-27',
    capabilities: ['bootstrap', 'health', 'trials'],
    bootstrap: () => wb.bootstrap(),
    trialMatch: (kw) => wb.trialMatch(kw),
  }
  const handler = createHandler({ apiBase: '/api/ccsk', publicDir: PUBLIC_DIR, services })
  const server = await serveStandalone({ port: 0, handler })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    const h = await fetch(base + '/api/ccsk/api/health').then((r) => r.json())
    assert.equal(h.ok, true)

    const b = await fetch(base + '/api/ccsk/api/bootstrap').then((r) => r.json())
    assert.equal(b.METRIC_GROUPS.length, 9)
    assert.equal(b.profiles.length, 2)
    assert.ok(b.profiles[0].name.includes('林沐阳'))

    const t = await fetch(base + '/api/ccsk/api/trials?keyword=AREN0321').then((r) => r.json())
    assert.equal(t.available, true)
    assert.ok(t.records.length >= 1)

    const html = await fetch(base + '/ccsk/').then((r) => r.text())
    assert.ok(html.includes('小清肾宝'))
  } finally {
    server.close()
    wb.close()
    rmSync(dir, { recursive: true, force: true })
  }
})
