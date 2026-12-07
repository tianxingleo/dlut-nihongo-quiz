<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { exportData, importData, clearAllData } from '../db/database'
import { UI } from '../constants'
import { useToast } from '../composables/useToast'
import { useSettings } from '../composables/useSettings'
import { useAI } from '../composables/useAI'
import { useSync } from '../composables/useSync'
import { AI_DEFAULTS } from '../types/ai'
import type { AIConfig } from '../types/ai'

const { showToast } = useToast()
const { darkMode, dailyGoal, toggleDark, saveDailyGoal, applyTheme, loadSettings } = useSettings()
const { aiEnabled, aiConfig, saveAIConfig, toggleAI, testConnection: testAIConnection } = useAI()
const confirmClear = ref(false)
let clearTimer: ReturnType<typeof setTimeout> | null = null
const appVersion = import.meta.env.PACKAGE_VERSION || '0.0.0'

// AI 配置表单
const aiForm = ref<AIConfig>({
  apiKey: '',
  baseUrl: AI_DEFAULTS.baseUrl,
  model: AI_DEFAULTS.model,
  maxTokens: AI_DEFAULTS.maxTokens,
  temperature: AI_DEFAULTS.temperature,
})
const showApiKey = ref(false)
const testingConnection = ref(false)
const testResult = ref<{ success: boolean; message: string } | null>(null)

// 云端同步
const {
  connected: syncConnected,
  syncing,
  pendingCount,
  lastSyncText,
  lastError: syncError,
  deviceId,
  deviceName,
  autoSync,
  recordCounts,
  needsPassword,
  connectAndSync,
  disconnect: disconnectSync,
  resumeWithPassword,
  refreshNow,
  setAutoSync,
} = useSync()
const syncTokenInput = ref('')
const syncPasswordInput = ref('')
const showSyncToken = ref(false)
const rememberSyncToken = ref(false)
const manualGistId = ref('')
const connecting = ref(false)
const resuming = ref(false)

onMounted(async () => {
  try {
    await loadSettings()
    applyTheme()

    // 加载 AI 配置
    if (aiConfig.value) {
      aiForm.value = { ...aiConfig.value }
    }
  } catch (e) {
    // 设置页加载失败不阻断页面
    console.warn('设置页加载失败:', e)
    applyTheme()
  }
})

onUnmounted(() => {
  if (clearTimer) {
    clearTimeout(clearTimer)
    clearTimer = null
  }
})

async function handleExport() {
  const data = await exportData()
  const blob = new Blob([data], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `japanese-quiz-backup-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
  showToast('导出成功', 'success')
}

function handleImport() {
  // 导入前显示确认提示，支持选择导入模式
  const mode = confirm(
    '选择导入模式：\n\n' +
      '【确定】= 覆盖模式（清空现有数据后导入）\n' +
      '【取消】= 合并模式（保留现有数据，合并导入）\n\n' +
      '注意：系统会在导入前自动备份当前数据。',
  )

  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.json'
  input.onchange = async (e) => {
    const file = (e.target as HTMLInputElement).files?.[0]
    if (!file) return
    const text = await file.text()
    try {
      if (mode) {
        // 覆盖模式
        await importData(text)
        showToast('导入成功（覆盖模式）', 'success')
      } else {
        // 合并模式
        await importData(text, { merge: true })
        showToast('导入成功（合并模式）', 'success')
      }
    } catch {
      showToast('导入失败，请检查文件格式', 'error')
    }
  }
  input.click()
}

async function handleClear() {
  if (!confirmClear.value) {
    confirmClear.value = true
    clearTimer = setTimeout(() => {
      confirmClear.value = false
      clearTimer = null
    }, UI.CLEAR_CONFIRM_TIMEOUT)
    return
  }
  if (clearTimer) {
    clearTimeout(clearTimer)
    clearTimer = null
  }
  await clearAllData()
  confirmClear.value = false
  showToast('数据已清空', 'success')
}

// AI 配置相关函数
async function handleSaveAIConfig() {
  try {
    await saveAIConfig(aiForm.value)
    showToast('AI 配置已保存', 'success')
    testResult.value = null
  } catch {
    showToast('保存失败', 'error')
  }
}

async function handleTestConnection() {
  testingConnection.value = true
  testResult.value = null

  try {
    // 先保存配置
    await saveAIConfig(aiForm.value)
    // 测试连接
    testResult.value = await testAIConnection()
  } catch {
    testResult.value = { success: false, message: '测试失败' }
  } finally {
    testingConnection.value = false
  }
}

async function handleToggleAI(enabled: boolean) {
  if (enabled && !aiForm.value.apiKey) {
    showToast('请先配置 API Key', 'error')
    return
  }
  await toggleAI(enabled)
  showToast(enabled ? 'AI 功能已启用' : 'AI 功能已禁用', 'success')
}

// 云端同步：状态文案与操作
const syncStatusText = computed(() => {
  if (!syncConnected.value) return '未连接'
  if (syncing.value) return '同步中…'
  if (needsPassword.value) return '已连接，等待输入同步密码'
  if (syncError.value) return '同步异常'
  return '已连接'
})

const syncStatusClass = computed(() => {
  if (!syncConnected.value) return ''
  if (syncing.value || needsPassword.value) return 'warn'
  if (syncError.value) return 'error'
  return 'ok'
})

const syncRecordText = computed(() => {
  if (!recordCounts.value) return '本地库第二阶段接入后展示'
  const c = recordCounts.value
  return `答题 ${c.attempts} 条 · 题目 ${c.questions} 题`
})

async function handleConnect() {
  if (connecting.value) return
  connecting.value = true
  try {
    const result = await connectAndSync({
      token: syncTokenInput.value,
      password: syncPasswordInput.value,
      rememberToken: rememberSyncToken.value,
      gistId: manualGistId.value.trim() || undefined,
    })
    if (result.status === 'error') {
      showToast(result.message ?? '连接失败', 'error')
    } else {
      showToast('已连接并完成首次同步', 'success')
      syncTokenInput.value = ''
      syncPasswordInput.value = ''
      manualGistId.value = ''
    }
  } finally {
    connecting.value = false
  }
}

async function handleResumeSync() {
  if (resuming.value) return
  resuming.value = true
  try {
    const result = await resumeWithPassword(syncPasswordInput.value)
    if (result.status === 'error' || result.status === 'needs-password') {
      showToast(result.message ?? '恢复失败', 'error')
    } else {
      showToast('同步已恢复', 'success')
      syncPasswordInput.value = ''
    }
  } finally {
    resuming.value = false
  }
}

async function handleSyncNow() {
  const result = await refreshNow()
  if (result.status === 'ok') {
    showToast('同步完成', 'success')
  } else if (result.status === 'up-to-date') {
    showToast('已是最新，无需同步', 'info')
  } else if (result.status === 'busy') {
    showToast('上一轮同步尚未结束', 'info')
  } else if (result.status === 'offline') {
    showToast('连不上云端，已保留本地数据', 'info')
  } else if (result.message) {
    showToast(result.message, 'error')
  }
}

function handleDisconnectSync() {
  if (!confirm('断开后本机不再自动同步，云端数据会保留。确定断开吗？')) return
  disconnectSync()
  showToast('已断开云端同步', 'success')
}

function handleAutoSyncToggle() {
  setAutoSync(!autoSync.value)
}
</script>
<template>
  <div class="settings-page">
    <header class="page-header">
      <h1>设置</h1>
    </header>

    <div class="section">
      <h2>外观</h2>
      <button class="toggle-row" role="switch" :aria-checked="darkMode" @click="toggleDark">
        <span>深色模式</span>
        <span class="toggle-state">{{ darkMode ? '开' : '关' }}</span>
      </button>
    </div>

    <div class="section">
      <h2>学习目标</h2>
      <div class="goal-row">
        <span>每日答题目标</span>
        <div class="goal-input-group">
          <input
            v-model.number="dailyGoal"
            type="number"
            min="1"
            max="200"
            class="goal-input"
            :class="{ 'input-error': dailyGoal < 1 || dailyGoal > 200 }"
            @change="saveDailyGoal()"
            @blur="saveDailyGoal()"
          />
          <span class="goal-unit">题/天</span>
        </div>
      </div>
      <Transition name="fade">
        <p v-if="dailyGoal < 1 || dailyGoal > 200" class="validation-hint">
          请输入 1-200 之间的数字
        </p>
      </Transition>
    </div>

    <div class="section">
      <h2>数据管理</h2>
      <div class="action-row">
        <button class="btn btn-outline" @click="handleExport">导出备份</button>
        <button class="btn btn-outline" @click="handleImport">导入备份</button>
      </div>
      <div class="action-row">
        <button class="btn btn-outline danger" @click="handleClear">
          <Transition name="fade" mode="out-in">
            <span :key="String(confirmClear)">{{
              confirmClear ? '再次点击确认清空' : '清空所有数据'
            }}</span>
          </Transition>
        </button>
      </div>
    </div>

    <div class="section">
      <h2>云端同步</h2>
      <p class="ai-description">
        经 GitHub 私有 Gist 在多设备间同步刷题记录，学习数据经同步密码加密后上传。
      </p>

      <details class="sync-guide" :open="!syncConnected">
        <summary>配置教程</summary>
        <ol>
          <li>
            获取令牌：打开
            <a href="https://github.com/settings/tokens" target="_blank" rel="noreferrer">令牌页</a>
            新建 classic 令牌，只勾选 <code>gist</code> 权限，把
            <code>ghp_</code> 开头的令牌粘贴到下方。
          </li>
          <li>设置同步密码：自己定一个密码，用于加密上传的数据；多台设备必须用同一个密码。</li>
          <li>点「连接并同步」：应用会自动创建私有 Gist 并上传本机记录。</li>
          <li>其他设备重复以上步骤（同一令牌、同一密码），多端记录即自动合并。</li>
        </ol>
        <p class="guide-flow">
          同步流程：本机记录加密上传，同时拉取其他设备的记录解密合并，同题以最新时间为准；本地有新记录后约
          1～2 分钟自动同步一轮，也可点「立即同步」手动触发。
        </p>
      </details>

      <div class="sync-status">
        <span class="status-dot" :class="syncStatusClass"></span>
        <Transition name="fade" mode="out-in">
          <span :key="syncStatusClass">{{ syncStatusText }}</span>
        </Transition>
      </div>

      <template v-if="!syncConnected">
        <div class="ai-config-form">
          <div class="form-group">
            <label for="sync-token">GitHub Token</label>
            <div class="api-key-input">
              <input
                id="sync-token"
                v-model="syncTokenInput"
                :type="showSyncToken ? 'text' : 'password'"
                placeholder="ghp_ 开头的令牌，需勾选 gist 权限"
                autocomplete="off"
              />
              <button class="toggle-visibility" @click="showSyncToken = !showSyncToken">
                {{ showSyncToken ? '隐藏' : '显示' }}
              </button>
            </div>
            <span class="form-hint">在 GitHub 个人设置中生成，仅需勾选 gist 权限</span>
          </div>

          <div class="form-group">
            <label for="sync-password">同步密码</label>
            <input
              id="sync-password"
              v-model="syncPasswordInput"
              type="password"
              placeholder="用于加密云端数据，请牢记"
              autocomplete="off"
            />
            <span class="form-hint">只保存在内存中，刷新页面后需重新输入</span>
          </div>

          <label class="remember-row">
            <input v-model="rememberSyncToken" type="checkbox" />
            <span>记住 Token（保存在本机浏览器）</span>
          </label>
          <Transition name="fade">
            <p v-if="rememberSyncToken" class="risk-hint">
              风险提示：Token
              将以明文存放在本机浏览器存储中，能接触这台设备的人可能看到。请勿在公共电脑上勾选。
            </p>
          </Transition>

          <details class="advanced">
            <summary>手动填写 gist 编号（找回老记录）</summary>
            <div class="form-group">
              <input
                v-model="manualGistId"
                type="text"
                placeholder="留空则自动找回或新建"
                autocomplete="off"
              />
            </div>
          </details>

          <div class="ai-actions">
            <button class="btn btn-accent" :disabled="connecting" @click="handleConnect">
              <span v-if="connecting" class="ui-spinner" aria-hidden="true" />{{
                connecting ? '连接中...' : '连接并同步'
              }}
            </button>
          </div>
        </div>
      </template>

      <template v-else>
        <div class="info-row">
          <span>本机设备</span>
          <span>{{ deviceName }}（{{ deviceId }}）</span>
        </div>
        <div class="info-row">
          <span>学习记录</span>
          <span>{{ syncRecordText }}</span>
        </div>
        <div class="info-row">
          <span>上次同步</span>
          <span>{{ lastSyncText || '尚未同步' }}</span>
        </div>
        <Transition name="fade">
          <div v-if="pendingCount > 0" class="info-row">
            <span>待同步</span>
            <span>{{ pendingCount }} 条</span>
          </div>
        </Transition>

        <Transition name="fade">
          <div v-if="needsPassword" class="form-group resume-block">
            <label for="sync-password-again">同步密码</label>
            <div class="api-key-input">
              <input
                id="sync-password-again"
                v-model="syncPasswordInput"
                type="password"
                placeholder="刷新后需重新输入密码"
                autocomplete="off"
              />
              <button class="toggle-visibility" :disabled="resuming" @click="handleResumeSync">
                <span v-if="resuming" class="ui-spinner" aria-hidden="true" />{{
                  resuming ? '恢复中' : '恢复同步'
                }}
              </button>
            </div>
          </div>
        </Transition>

        <div class="ai-toggle-row">
          <span>自动同步</span>
          <button class="toggle-btn" :class="{ active: autoSync }" @click="handleAutoSyncToggle">
            {{ autoSync ? '已开启' : '已关闭' }}
          </button>
        </div>

        <div class="ai-actions">
          <button class="btn btn-accent" :disabled="syncing" @click="handleSyncNow">
            <span v-if="syncing" class="ui-spinner" aria-hidden="true" />{{
              syncing ? '同步中...' : '立即同步'
            }}
          </button>
          <button class="btn btn-outline danger" @click="handleDisconnectSync">断开连接</button>
        </div>
      </template>

      <Transition name="rise">
        <div v-if="syncError" class="test-result error" role="alert">{{ syncError }}</div>
      </Transition>
    </div>

    <div class="section">
      <h2>AI 助手</h2>
      <p class="ai-description">配置 AI 后，可以在做题时获取详细解析，也可以进行自由问答。</p>

      <div class="ai-toggle-row">
        <span>启用 AI 功能</span>
        <button
          class="toggle-btn"
          :class="{ active: aiEnabled }"
          @click="handleToggleAI(!aiEnabled)"
        >
          {{ aiEnabled ? '已启用' : '未启用' }}
        </button>
      </div>

      <div class="ai-config-form">
        <div class="form-group">
          <label for="ai-api-key">API Key</label>
          <div class="api-key-input">
            <input
              id="ai-api-key"
              v-model="aiForm.apiKey"
              :type="showApiKey ? 'text' : 'password'"
              placeholder="输入你的 API Key"
              @change="testResult = null"
            />
            <button class="toggle-visibility" @click="showApiKey = !showApiKey">
              {{ showApiKey ? '隐藏' : '显示' }}
            </button>
          </div>
          <span class="form-hint">支持 DeepSeek、OpenAI 等兼容格式的 API</span>
        </div>

        <div class="form-group">
          <label for="ai-base-url">API 地址</label>
          <input
            id="ai-base-url"
            v-model="aiForm.baseUrl"
            type="text"
            placeholder="https://api.deepseek.com"
          />
          <span class="form-hint">DeepSeek: https://api.deepseek.com</span>
        </div>

        <div class="form-group">
          <label for="ai-model">模型名称</label>
          <input id="ai-model" v-model="aiForm.model" type="text" placeholder="deepseek-chat" />
          <span class="form-hint">DeepSeek: deepseek-chat | OpenAI: gpt-4o-mini</span>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="ai-max-tokens">最大 Token 数</label>
            <input
              id="ai-max-tokens"
              v-model.number="aiForm.maxTokens"
              type="number"
              min="256"
              max="8192"
              step="256"
            />
          </div>
          <div class="form-group">
            <label for="ai-temperature">温度 (0-2)</label>
            <input
              id="ai-temperature"
              v-model.number="aiForm.temperature"
              type="number"
              min="0"
              max="2"
              step="0.1"
            />
          </div>
        </div>

        <div class="ai-actions">
          <button class="btn btn-accent" @click="handleSaveAIConfig">保存配置</button>
          <button
            class="btn btn-outline"
            :disabled="!aiForm.apiKey || testingConnection"
            @click="handleTestConnection"
          >
            <span v-if="testingConnection" class="ui-spinner" aria-hidden="true" />{{
              testingConnection ? '测试中...' : '测试连接'
            }}
          </button>
        </div>

        <Transition name="rise">
          <div
            v-if="testResult"
            class="test-result"
            :class="testResult.success ? 'success' : 'error'"
            role="alert"
          >
            {{ testResult.message }}
          </div>
        </Transition>
      </div>
    </div>

    <div class="section">
      <h2>快捷键</h2>
      <div class="shortcut-list">
        <div class="shortcut"><kbd>A/B/C/D 或 1/2/3/4</kbd><span>选择选项</span></div>
        <div class="shortcut"><kbd>E 或 5</kbd><span>多选第五选项</span></div>
        <div class="shortcut"><kbd>Enter</kbd><span>提交 / 下一题</span></div>
        <div class="shortcut"><kbd>N</kbd><span>下一题</span></div>
        <div class="shortcut"><kbd>P</kbd><span>上一题</span></div>
        <div class="shortcut"><kbd>B</kbd><span>收藏题目</span></div>
      </div>
    </div>

    <div class="section">
      <h2>关于</h2>
      <p class="about-text">
        本平台整合了 77 门课程、118 个题库的期末复习题，覆盖日语、数学、物理、电路等多个学科。
        支持多种刷题模式、智能错题本、掌握度分析，所有数据存储在浏览器本地，无需联网。
      </p>
      <p class="about-links">
        <a href="https://github.com/tianxingleo/dlut-nihongo-quiz" target="_blank">GitHub 仓库</a>
        <span class="sep">·</span>
        <span>Apache-2.0</span>
        <span class="sep">·</span>
        <span>v{{ appVersion }}</span>
      </p>
    </div>
  </div>
</template>
<style scoped>
.settings-page {
  max-width: 560px;
  margin: 0 auto;
}
.page-header {
  margin-bottom: 24px;
}
h1 {
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: 700;
}

.section {
  margin-bottom: 20px;
  padding: 18px 22px;
  border: 1px solid var(--border);
  background: var(--bg-card);
}
.section h2 {
  font-size: var(--text-md);
  font-weight: 600;
  margin-bottom: 12px;
  color: var(--text-primary);
}

.info-row {
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
  font-size: var(--text-md);
  color: var(--text-secondary);
}

.toggle-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  padding: 6px 0;
  font-size: var(--text-md);
  color: var(--text-secondary);
  user-select: none;
  background: none;
  border: none;
  width: 100%;
  text-align: left;
  font-family: inherit;
}
.toggle-row:hover .toggle-state {
  border-color: var(--accent);
}
.toggle-state {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--accent);
  padding: 3px 14px;
  border: 1px solid var(--border);
  transition:
    border-color 0.18s var(--ease-ink),
    color 0.18s var(--ease-ink);
}

.action-row {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}
.goal-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
  font-size: var(--text-md);
  color: var(--text-secondary);
}
.goal-input-group {
  display: flex;
  align-items: center;
  gap: 8px;
}
.goal-input {
  width: 64px;
  padding: 4px 8px;
  font-size: var(--text-md);
  text-align: center;
  background: var(--bg-hover);
  border: 1px solid var(--border);
  color: var(--text-primary);
  font-family: var(--font-mono);
  transition: border-color 0.18s var(--ease-ink);
}
.goal-input:focus {
  outline: none;
  border-color: var(--accent);
}
.goal-unit {
  font-size: var(--text-base);
  color: var(--text-muted);
}
.input-error {
  border-color: var(--wrong) !important;
}
.validation-hint {
  color: var(--wrong);
  font-size: var(--text-sm);
  margin-top: 4px;
}

.shortcut-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.shortcut {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: var(--text-md);
}
.shortcut kbd {
  padding: 3px 8px;
  background: var(--bg-hover);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  border: 1px solid var(--border);
  min-width: 64px;
  text-align: center;
}
.shortcut span {
  color: var(--text-secondary);
}

.about-text {
  font-size: var(--text-md);
  color: var(--text-secondary);
  line-height: 1.8;
}
.about-links {
  margin-top: 12px;
  font-size: var(--text-base);
  color: var(--text-muted);
  display: flex;
  align-items: center;
  gap: 8px;
}
.about-links a {
  color: var(--accent);
}
.sep {
  color: var(--border);
}

/* AI 配置样式 */
.ai-description {
  font-size: var(--text-base);
  color: var(--text-muted);
  margin-bottom: 16px;
  line-height: 1.6;
}

.ai-toggle-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  margin-bottom: 16px;
  border-bottom: 1px solid var(--border);
  font-size: var(--text-md);
  color: var(--text-secondary);
}

.toggle-btn {
  padding: 4px 14px;
  border: 1px solid var(--border);
  background: var(--bg-card);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--text-muted);
  cursor: pointer;
  transition:
    background 0.18s var(--ease-ink),
    color 0.18s var(--ease-ink),
    border-color 0.18s var(--ease-ink);
}

.toggle-btn.active {
  color: var(--accent);
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
}

.ai-config-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--text-secondary);
}

.form-group input {
  padding: 8px 12px;
  font-size: var(--text-md);
  border: 1px solid var(--border);
  background: var(--bg-card);
  color: var(--text-primary);
  font-family: var(--font-mono);
  transition: border-color 0.18s var(--ease-ink);
}

.form-group input:focus {
  outline: none;
  border-color: var(--accent);
}

.form-hint {
  font-size: var(--text-sm);
  color: var(--text-muted);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.api-key-input {
  display: flex;
  gap: 8px;
}

.api-key-input input {
  flex: 1;
}

.toggle-visibility {
  padding: 8px 12px;
  border: 1px solid var(--border);
  background: var(--bg-card);
  font-size: var(--text-sm);
  color: var(--text-muted);
  cursor: pointer;
  white-space: nowrap;
  transition:
    background 0.18s var(--ease-ink),
    color 0.18s var(--ease-ink),
    border-color 0.18s var(--ease-ink);
}

.toggle-visibility:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.ai-actions {
  display: flex;
  gap: 8px;
  margin-top: 4px;
}

.test-result {
  padding: 10px 14px;
  font-size: var(--text-base);
  border-left: 3px solid;
}

.test-result.success {
  border-left-color: var(--correct);
  background: color-mix(in srgb, var(--correct) 10%, transparent);
  color: var(--correct);
}

.test-result.error {
  border-left-color: var(--wrong);
  background: color-mix(in srgb, var(--wrong) 8%, transparent);
  color: var(--wrong);
}

/* 云端同步样式（复用上方表单与按钮类，仅补充状态行等少量样式） */
.sync-status {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: var(--text-base);
  color: var(--text-secondary);
  margin-bottom: 14px;
}
.status-dot {
  width: 8px;
  height: 8px;
  border-radius: var(--radius-full);
  background: var(--text-muted);
  flex-shrink: 0;
}
.status-dot.ok {
  background: var(--correct);
}
.status-dot.warn {
  background: var(--accent);
}
.status-dot.error {
  background: var(--wrong);
}
.remember-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: var(--text-base);
  color: var(--text-secondary);
  cursor: pointer;
}
.remember-row input {
  accent-color: var(--accent);
}
.risk-hint {
  font-size: var(--text-sm);
  line-height: 1.7;
  color: var(--wrong);
  background: color-mix(in srgb, var(--wrong) 8%, transparent);
  border-left: 3px solid var(--wrong);
  padding: 8px 12px;
}
.advanced {
  font-size: var(--text-base);
  color: var(--text-secondary);
}
.advanced summary {
  cursor: pointer;
  padding: 6px 0;
}
.advanced .form-group {
  margin-top: 6px;
}
.resume-block {
  margin: 12px 0;
}
.sync-guide {
  font-size: var(--text-base);
  color: var(--text-secondary);
  border: 1px solid var(--border);
  padding: 8px 14px;
  margin-bottom: 14px;
}
.sync-guide summary {
  cursor: pointer;
  padding: 4px 0;
  font-weight: 600;
  color: var(--text-primary);
}
.sync-guide ol {
  margin: 8px 0 8px 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  line-height: 1.7;
}
.sync-guide a {
  color: var(--accent);
}
.sync-guide code {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  padding: 1px 5px;
  background: var(--bg-hover);
  border: 1px solid var(--border);
}
.guide-flow {
  margin: 8px 0 6px;
  padding-top: 8px;
  border-top: 1px dashed var(--border);
  line-height: 1.7;
}

@media (max-width: 480px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
