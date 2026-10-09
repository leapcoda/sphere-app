<template>
  <a class="h-10 px-4 bg-surface flex items-center justify-between gap-2" :href="href" target="_blank">
    <div class="flex items-center min-w-0">
      <svg-icon class="shrink-0" name="github" :size="16" />
      <span class="ml-1 text-xs font-semibold text-foreground truncate">{{ commit }}</span>
      <svg-icon class="ml-1 shrink-0" :name="ciBadge.name" :size="12" :color="ciBadge.color" />
    </div>
    <div class="flex items-center shrink-0">
      <span class="text-[10px] text-foreground-4">{{ formatCommitTime(updatedAt) }}</span>
      <svg-icon class="rotate-180" name="back" :size="10" color="var(--color-foreground-4)" />
    </div>
  </a>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

import { formatCommitTime } from '@/utils/format';

interface Props {
  // 仓库地址
  href: string;
  // 提交信息
  commit: string;
  // 提交时间
  updatedAt: string | number | Date;
  // CI 状态
  ci: 'success' | 'failure';
}

const { ci } = defineProps<Props>();

const ciBadge = computed(() => (ci === 'success'
  ? { name: 'check', color: '#1f883d' }
  : { name: 'close', color: '#cf222e' }));
</script>