/**
 * 同步载荷加解密：同步密码经 PBKDF2 派生密钥，再做 AES-256-GCM 加解密。
 *
 * 密文信封格式：DQS1.<base64(盐 16 字节 ‖ 随机向量 12 字节 ‖ 密文)>
 * 只依赖 Web Crypto 与 fetch，不新增任何运行时依赖。
 */
import { SyncError } from '../../types/sync'

/** 信封前缀：版本号，发现未知前缀直接报格式错误而非尝试解密 */
const ENVELOPE_PREFIX = 'DQS1.'
/** PBKDF2 迭代次数：兼顾防暴力破解与低端设备的解密耗时 */
const PBKDF2_ITERATIONS = 120000
const SALT_BYTES = 16
const IV_BYTES = 12

function getSubtle(): SubtleCrypto {
  const subtle = globalThis.crypto?.subtle
  if (!subtle) {
    throw new SyncError('unknown', '当前环境不支持加密组件，无法使用云端同步')
  }
  return subtle
}

function getRandomValues(): (array: Uint8Array) => Uint8Array {
  const cryptoRef = globalThis.crypto
  if (!cryptoRef?.getRandomValues) {
    throw new SyncError('unknown', '当前环境不支持安全随机数，无法使用云端同步')
  }
  return cryptoRef.getRandomValues.bind(cryptoRef) as (array: Uint8Array) => Uint8Array
}

async function deriveKey(password: string, salt: Uint8Array): Promise<CryptoKey> {
  const subtle = getSubtle()
  const baseKey = await subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveKey'],
  )
  // Uint8Array<ArrayBuffer> 与 TS 内置 BufferSource 声明存在泛型方差冲突，
  // 这里复制一份底层缓冲再传入，保证各版本类型检查通过。
  const saltCopy = new Uint8Array(salt).buffer as ArrayBuffer
  return subtle.deriveKey(
    { name: 'PBKDF2', salt: saltCopy, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  )
}

/** 浏览器与 Node 单测环境通用的字节/base64 互转 */
function bytesToBase64(bytes: Uint8Array): string {
  let binary = ''
  const CHUNK = 0x8000
  for (let i = 0; i < bytes.length; i += CHUNK) {
    binary += String.fromCharCode(...bytes.subarray(i, i + CHUNK))
  }
  return btoa(binary)
}

function base64ToBytes(text: string): Uint8Array {
  let binary: string
  try {
    binary = atob(text)
  } catch {
    throw new SyncError('invalid-payload', '云端数据已损坏，无法解析')
  }
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes
}

/** 用同步密码加密明文载荷，返回可直接存入 gist 文件的信封字符串 */
export async function encryptPayload(password: string, plaintext: string): Promise<string> {
  if (!password) {
    throw new Error('同步密码不能为空')
  }
  const subtle = getSubtle()
  const randomValues = getRandomValues()
  const salt = randomValues(new Uint8Array(SALT_BYTES))
  const iv = randomValues(new Uint8Array(IV_BYTES))
  const key = await deriveKey(password, salt)
  const ivCopy = new Uint8Array(iv).buffer as ArrayBuffer
  const cipherBuffer = await subtle.encrypt(
    { name: 'AES-GCM', iv: ivCopy },
    key,
    new TextEncoder().encode(plaintext),
  )
  const packed = new Uint8Array(SALT_BYTES + IV_BYTES + cipherBuffer.byteLength)
  packed.set(salt, 0)
  packed.set(iv, SALT_BYTES)
  packed.set(new Uint8Array(cipherBuffer), SALT_BYTES + IV_BYTES)
  return ENVELOPE_PREFIX + bytesToBase64(packed)
}

/**
 * 解密云端取回的信封字符串。
 * 密码错误与密文篡改在 GCM 下无法区分，统一报"密码错误或数据损坏"。
 */
export async function decryptPayload(password: string, envelope: string): Promise<string> {
  if (!password) {
    throw new Error('同步密码不能为空')
  }
  if (!envelope.startsWith(ENVELOPE_PREFIX)) {
    throw new SyncError('invalid-payload', '云端数据格式无法识别，可能不是本应用写入的同步文件')
  }
  const packed = base64ToBytes(envelope.slice(ENVELOPE_PREFIX.length))
  if (packed.length <= SALT_BYTES + IV_BYTES) {
    throw new SyncError('invalid-payload', '云端数据不完整，无法解密')
  }
  const salt = packed.slice(0, SALT_BYTES)
  const iv = packed.slice(SALT_BYTES, SALT_BYTES + IV_BYTES)
  const cipher = packed.slice(SALT_BYTES + IV_BYTES)
  const key = await deriveKey(password, salt)
  const subtle = getSubtle()
  const cipherCopy = new Uint8Array(cipher).buffer as ArrayBuffer
  const ivCopy = new Uint8Array(iv).buffer as ArrayBuffer
  try {
    const plainBuffer = await subtle.decrypt({ name: 'AES-GCM', iv: ivCopy }, key, cipherCopy)
    return new TextDecoder().decode(plainBuffer)
  } catch {
    throw new SyncError('decrypt-failed', '同步密码错误或云端数据已损坏，无法解密')
  }
}
