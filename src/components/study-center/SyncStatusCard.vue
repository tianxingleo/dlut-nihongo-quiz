<script setup lang="ts">
import { computed } from 'vue'
import { useSync } from '../../composables/useSync'

const sync = useSync()

const text = computed(() => {
  if (!sync.connected.value) return '学习记录已保存在本机'
  if (sync.syncing.value) return '正在同步学习进度'
  if (sync.needsPassword.value) return '请输入同步密码以恢复云同步'
  if (sync.lastError.value) return '本地数据安全，可稍后重试'
  if (sync.pendingCount.value > 0) return '有新的学习记录待同步'
  return '云端已同步'
})

const dotClass = computed(() => {
  if (!sync.connected.value) return ''
  if (sync.syncing.value || sync.needsPassword.value) return 'warn'
  if (sync.lastError.value) return 'error'
  return 'ok'
})

async function handleSync() {
  await sync.refreshNow()
}
</script>
<template>
  <section class="sync-card">
    <div class="sync-status">
      <span class="status-dot" :class="dotClass" aria-hidden="true" />
      <div class="sync-body">
        <p class="sync-text">{{ text }}</p>
        <p v-if="sync.lastSyncText.value" class="sync-sub">
          最近同步 {{ sync.lastSyncText.value }}
        </p>
        <p v-else class="sync-sub">开启同步后可在多设备间继续学习</p>
      </div>
    </div>
    <div class="sync-actions">
      <button v-if="sync.connected.value" class="btn btn-outline btn-sm" @click="handleSync">
        立即同步
      </button>
      <RouterLink class="btn btn-ghost btn-sm" to="/settings">高级同步设置</RouterLink>
    </div>
  </section>
</template>
<style scoped>
.sync-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 16px 20px;
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
}
.sync-status {
  display: flex;
  gap: 12px;
  align-items: center;
  min-width: 0;
}
.status-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--text-muted);
  flex-shrink: 0;
}
.status-dot.ok {
  background: var(--correct);
}
.status-dot.warn {
  background: var(--warning);
}
.status-dot.error {
  background: var(--wrong);
}
.sync-text {
  margin: 0;
  font-size: 14px;
}
.sync-sub {
  margin: 2px 0 0;
  font-size: 12px;
  color: var(--text-muted);
}
.sync-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
</style>
