import { describe, it, expect } from 'vitest'
import { SyncError } from '../../types/sync'
import { encryptPayload, decryptPayload } from './crypto'

describe('同步载荷加解密', () => {
  it('加密再解密得到原文（往返一致）', async () => {
    const plaintext = JSON.stringify({ attempts: [{ questionId: 'q1' }], 中文: '刷题记录' })
    const envelope = await encryptPayload('正确的同步密码', plaintext)
    expect(envelope.startsWith('DQS1.')).toBe(true)
    await expect(decryptPayload('正确的同步密码', envelope)).resolves.toBe(plaintext)
  })

  it('同一明文两次加密结果不同（盐与随机向量每次 fresh 生成）', async () => {
    const first = await encryptPayload('密码', 'hello')
    const second = await encryptPayload('密码', 'hello')
    expect(first).not.toBe(second)
    await expect(decryptPayload('密码', first)).resolves.toBe('hello')
    await expect(decryptPayload('密码', second)).resolves.toBe('hello')
  })

  it('密码错误时解密失败并报友好错误', async () => {
    const envelope = await encryptPayload('密码A', '秘密学习记录')
    const error = await decryptPayload('密码B', envelope).catch((e: unknown) => e)
    expect(error).toBeInstanceOf(SyncError)
    expect((error as SyncError).code).toBe('decrypt-failed')
  })

  it('密文被篡改时解密失败', async () => {
    const envelope = await encryptPayload('密码', '重要数据')
    const tampered = envelope.slice(0, -4) + (envelope.endsWith('A') ? 'BBBB' : 'AAAA')
    await expect(decryptPayload('密码', tampered)).rejects.toMatchObject({
      code: 'decrypt-failed',
    })
  })

  it('非本应用写入的内容报格式错误', async () => {
    await expect(decryptPayload('密码', '随便一段明文')).rejects.toMatchObject({
      code: 'invalid-payload',
    })
  })

  it('空密码直接拒绝加解密', async () => {
    await expect(encryptPayload('', 'x')).rejects.toThrow('同步密码不能为空')
    await expect(decryptPayload('', 'DQS1.eA==')).rejects.toThrow('同步密码不能为空')
  })
})
