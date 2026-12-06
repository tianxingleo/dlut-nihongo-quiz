/**
 * exportData 敏感凭据过滤的单测（fake-indexeddb + 真实 Dexie）
 *
 * 回归覆盖：exportData 曾原样导出整张 settings 表，aiConfig 中的明文
 * apiKey 会随备份文件泄露。默认导出必须过滤敏感键，仅显式 opt-in
 *（includeSensitive: true）才导出；且导入不含敏感键的备份时，
 * 不得清空库中现有密钥。
 *
 * 运行: npx vitest run src/db/database.export.test.ts
 */
import 'fake-indexeddb/auto'
import { describe, it, expect, beforeEach } from 'vitest'
import { db, exportData, importData, setSetting, getSetting } from './database'
import type { AIConfig } from '../types/ai'

const SECRET = 'sk-test-secret-key-12345'

const aiConfig: AIConfig = {
  apiKey: SECRET,
  baseUrl: 'https://api.deepseek.com',
  model: 'deepseek-chat',
  maxTokens: 2048,
  temperature: 0.7,
}

async function resetDb() {
  await db.transaction('rw', db.tables, async () => {
    for (const t of db.tables) await t.clear()
  })
}

describe('exportData 敏感凭据过滤', () => {
  beforeEach(resetDb)

  it('默认导出不含 aiConfig，明文 apiKey 不出现在导出结果中', async () => {
    await setSetting('aiConfig', aiConfig)
    await setSetting('darkMode', true)

    const json = await exportData()

    // 原始字符串层面断言：密钥不得以任何形式出现在默认导出中
    expect(json).not.toContain(SECRET)
    const parsed = JSON.parse(json) as { settings: { key: string; value: string }[] }
    const keys = parsed.settings.map((s) => s.key)
    expect(keys).not.toContain('aiConfig')
    // 非敏感设置不受影响
    expect(keys).toContain('darkMode')
  })

  it('显式 opt-in（includeSensitive: true）时才导出 aiConfig', async () => {
    await setSetting('aiConfig', aiConfig)

    const json = await exportData({ includeSensitive: true })

    expect(json).toContain(SECRET)
    const parsed = JSON.parse(json) as { settings: { key: string; value: string }[] }
    const entry = parsed.settings.find((s) => s.key === 'aiConfig')
    expect(entry).toBeDefined()
    expect((JSON.parse(entry!.value) as AIConfig).apiKey).toBe(SECRET)
  })
})

describe('importData 不得清空现有密钥', () => {
  beforeEach(resetDb)

  it('覆盖导入默认备份（不含 aiConfig）时保留库中现有密钥', async () => {
    await setSetting('aiConfig', aiConfig)
    const backup = await exportData() // 默认导出，不含 aiConfig
    await setSetting('darkMode', true) // 导入后应被备份值覆盖的普通设置

    await importData(backup)

    expect(await getSetting('aiConfig', null)).toEqual(aiConfig)
  })

  it('合并导入默认备份（不含 aiConfig）时保留库中现有密钥', async () => {
    await setSetting('aiConfig', aiConfig)
    const backup = await exportData()

    await importData(backup, { merge: true })

    expect(await getSetting('aiConfig', null)).toEqual(aiConfig)
  })

  it('备份显式带有 aiConfig 时，覆盖导入用备份值恢复凭据', async () => {
    const withKey = JSON.stringify({
      version: 2,
      settings: [{ key: 'aiConfig', value: JSON.stringify(aiConfig) }],
    })

    await importData(withKey)

    expect(await getSetting('aiConfig', null)).toEqual(aiConfig)
  })
})
