<script setup lang="ts">
defineProps<{ label: string; value: string | number; sub?: string }>()
</script>
<template>
  <div class="stat-card">
    <div class="stat-value">{{ value }}</div>
    <div class="stat-label">{{ label }}</div>
    <div v-if="sub" class="stat-sub">{{ sub }}</div>
  </div>
</template>
<style scoped>
.stat-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 16px 20px;
  min-width: 100px;
  flex: 1;
}
.stat-value {
  font-family: var(--font-display);
  font-size: var(--text-stat);
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.1;
  letter-spacing: 0.5px;
  overflow-wrap: anywhere;
}
.stat-label {
  font-size: var(--text-base);
  color: var(--text-secondary);
  margin-top: 6px;
}
.stat-sub {
  font-size: var(--text-sm);
  color: var(--text-muted);
  margin-top: 2px;
}
/* 窄屏双列卡：数字降一档，不断字 */
@media (max-width: 480px) {
  .stat-card {
    padding: 12px 14px;
  }
  .stat-value {
    font-size: var(--text-2xl);
  }
}
</style>
