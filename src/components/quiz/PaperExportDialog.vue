<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import {
  buildPaperHtml,
  buildPaperMarkdown,
  type PaperExportOptions,
  type PaperExportSource,
} from '../../features/quiz/paperExport'

const props = defineProps<{ source: PaperExportSource }>()
const emit = defineEmits<{ close: [] }>()
const dialog = ref<HTMLDialogElement>()
const preparing = ref(false)
const error = ref('')
const options = reactive<PaperExportOptions>({
  workspaceHeightMm: 24,
  answers: false,
  explanations: false,
  placement: 'end',
  style: 'exam',
})
const previewLimit = 3
const preview = computed(() => buildPaperHtml(props.source, options, previewLimit))
let printFrame: HTMLIFrameElement | undefined

onMounted(() => dialog.value?.showModal())
onBeforeUnmount(() => printFrame?.remove())

function downloadMarkdown() {
  const markdown = buildPaperMarkdown(props.source, options)
  const url = URL.createObjectURL(new Blob([markdown], { type: 'text/markdown;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download =
    (props.source.title.replace(/[<>:"/\\|?*\u0000-\u001f]/g, '-').trim() || '试卷') + '.md'
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function printPaper() {
  error.value = ''
  preparing.value = true
  printFrame?.remove()

  const frame = document.createElement('iframe')
  frame.title = '待打印试卷'
  frame.className = 'paper-print-frame'
  frame.setAttribute('aria-hidden', 'true')
  frame.setAttribute('sandbox', 'allow-same-origin allow-modals')
  frame.tabIndex = -1
  printFrame = frame
  frame.addEventListener(
    'load',
    async () => {
      try {
        await frame.contentDocument?.fonts.ready
        if (!frame.isConnected) return
        const printWindow = frame.contentWindow
        if (!printWindow) throw new Error()
        printWindow.focus()
        printWindow.print()
      } catch {
        error.value = '无法打开打印窗口，请重试。'
      } finally {
        preparing.value = false
      }
    },
    { once: true },
  )
  frame.srcdoc = buildPaperHtml(props.source, options)
  document.body.append(frame)
}
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="dialog"
      class="paper-dialog"
      aria-labelledby="paper-export-title"
      @close="emit('close')"
      @keydown.stop
    >
      <header class="dialog-header">
        <div>
          <h2 id="paper-export-title">导出试卷</h2>
          <p>{{ source.title }} · {{ source.questions.length }} 题</p>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" @click="dialog?.close()">关闭</button>
      </header>

      <div class="dialog-content">
        <div class="paper-settings" aria-label="导出设置">
          <label class="paper-select">
            PDF 版式
            <select v-model="options.style">
              <option value="exam">正式试卷</option>
              <option value="minimal">极简黑白</option>
              <option value="study">复习讲义</option>
            </select>
          </label>
          <label class="paper-select">
            每题草稿留白
            <select v-model.number="options.workspaceHeightMm">
              <option :value="0">不留白</option>
              <option :value="8">0.8 厘米</option>
              <option :value="24">2.4 厘米</option>
              <option :value="48">4.8 厘米</option>
            </select>
          </label>
          <fieldset>
            <legend>参考内容</legend>
            <label><input v-model="options.answers" type="checkbox" /> 导出答案</label>
            <label><input v-model="options.explanations" type="checkbox" /> 导出解析</label>
          </fieldset>
          <label class="paper-select">
            答案与解析位置
            <select
              v-model="options.placement"
              :disabled="!options.answers && !options.explanations"
            >
              <option value="end">集中放在卷末</option>
              <option value="inline">放在对应题目下</option>
            </select>
          </label>
        </div>

        <div class="paper-preview">
          <p>{{ source.questions.length > previewLimit ? '预览前 3 题' : '试卷预览' }}</p>
          <iframe title="试卷预览" :srcdoc="preview" sandbox="allow-same-origin" />
        </div>
      </div>

      <Transition name="fade">
        <p v-if="error" class="print-hint" role="alert">{{ error }}</p>
      </Transition>
      <footer class="dialog-footer">
        <p class="print-hint">在打印窗口中选择「另存为 PDF」。</p>
        <div class="print-actions">
          <button type="button" class="btn btn-outline" @click="downloadMarkdown">
            下载 Markdown
          </button>
          <button type="button" class="btn btn-accent" :disabled="preparing" @click="printPaper">
            <span v-if="preparing" class="ui-spinner" aria-hidden="true" />{{
              preparing ? '正在排版…' : '打印 / 保存 PDF'
            }}
          </button>
        </div>
      </footer>
    </dialog>
  </Teleport>
</template>

<style scoped>
.paper-dialog {
  width: min(920px, calc(100% - 24px));
  max-height: calc(100% - 24px);
  padding: 0;
  color: var(--text-primary);
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-none);
  box-shadow: var(--shadow-float);
  /* 原生弹窗开合动画：支持 display 过渡的浏览器走淡入淡出 + 上浮，
     不支持的降级为瞬间开合，不影响功能 */
  transition:
    opacity var(--dur-fast) var(--ease-ink),
    transform var(--dur-fast) var(--ease-ink),
    display var(--dur-fast) allow-discrete;
}

.paper-dialog::backdrop {
  background: var(--overlay);
  transition:
    opacity var(--dur-fast) var(--ease-ink),
    display var(--dur-fast) allow-discrete;
}

@starting-style {
  .paper-dialog[open] {
    opacity: 0;
    transform: translateY(12px);
  }
  .paper-dialog[open]::backdrop {
    opacity: 0;
  }
}

.dialog-header,
.dialog-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px;
}

.dialog-header {
  border-bottom: 1px solid var(--border);
}

.dialog-header h2 {
  margin: 0 0 4px;
  font-size: 1.15rem;
}

.dialog-header p,
.paper-preview p,
.print-hint {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.85rem;
}

.dialog-content {
  display: grid;
  grid-template-columns: 210px minmax(0, 1fr);
  gap: 20px;
  padding: 16px 20px;
}

.paper-settings,
.paper-select,
fieldset {
  display: grid;
  align-content: start;
  gap: 8px;
}

.paper-settings {
  gap: 16px;
}

.paper-select,
fieldset {
  font-size: 0.9rem;
}

.paper-select select {
  width: 100%;
  padding: 8px;
  border: 1px solid var(--border);
  border-radius: var(--radius-none);
  font: inherit;
  color: inherit;
  background: var(--bg-card);
}

fieldset {
  margin: 0;
  padding: 8px 10px;
  border: 1px solid var(--border);
  border-radius: var(--radius-none);
}

.paper-preview iframe {
  width: 100%;
  height: clamp(245px, 52dvh, 530px);
  margin-top: 6px;
  border: 1px solid var(--border);
  border-radius: var(--radius-none);
  background: white;
}

.dialog-footer {
  flex-wrap: wrap;
  border-top: 1px solid var(--border);
}

.print-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.paper-dialog > [role='alert'] {
  padding: 0 20px 12px;
}

:global(.paper-print-frame) {
  position: fixed;
  left: -10000px;
  top: 0;
  width: 210mm;
  height: 297mm;
  border: 0;
}

@media (max-width: 640px) {
  .dialog-content {
    grid-template-columns: 1fr;
  }

  .paper-settings {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
