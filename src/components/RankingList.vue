<template>
  <div class="w-full bg-[linear-gradient(180deg,#e9fbfa_0,#fff_72px)] rounded-sm border-[0.5px] border-[#e6f7f6]">
    <!-- 标题 -->
    <div class="px-3 pt-3 pb-1.5 flex items-center">
      <svg-icon name="flame" :size="12" color="var(--color-brand)" />
      <span class="ml-1 text-xs font-semibold text-foreground">{{ title }}</span>
    </div>
    <!-- 榜单 -->
    <div v-for="(item, index) in items" :key="index" class="px-3 py-1 flex items-center">
      <img v-if="index < icons.length" class="h-4.5 w-4.5 shrink-0 object-contain" :src="icons[index]" alt="">
      <span v-else class="w-4.5 shrink-0 text-center text-xs font-semibold text-foreground-4">{{ index + 1 }}</span>
      <img class="ml-2.5 w-9 h-9 shrink-0 scale-125 object-contain" :src="item.image" alt="">
      <div class="ml-2.5 min-w-0 flex-1">
        <div class="flex items-center">
          <span class="text-[13px] text-foreground truncate">{{ item.title }}</span>
          <span v-if="item.badge"
            class="ml-1 shrink-0 px-0.5 rounded-xs border-[0.5px] border-brand/50 text-[8.5px] text-brand">
            {{ item.badge }}
          </span>
        </div>
        <p class="mt-0.5 text-[11px] text-foreground-4 truncate">{{ item.subtitle }}</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import rank1 from '@/assets/images/rank-1.webp';
import rank2 from '@/assets/images/rank-2.webp';
import rank3 from '@/assets/images/rank-3.webp';

const icons = [rank1, rank2, rank3];

interface RankingItem {
  title: string;
  subtitle: string;
  image: string;
  badge?: string;
}

interface Props {
  title: string;
  items: RankingItem[];
}

defineProps<Props>();
</script>