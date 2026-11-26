<template>
  <div class="page px-5 pb-5">
    <!-- 历史记录 -->
    <section v-if="historyList.length" class="mt-2">
      <div class="h-6 flex items-center justify-between">
        <h2 class="text-xs font-medium text-foreground">历史记录</h2>
        <svg-icon name="delete" :size="20" color="var(--icon-color)" @click="clearHistory" />
      </div>
      <div ref="historyRef" class="mt-2 flex flex-wrap gap-2">
        <div v-for="item in visibleHistory" :key="item"
          class="h-7.5 leading-7.5 px-2 max-w-35 truncate border-[0.5px] border-stroke-2 rounded-xs text-[13px] text-foreground-2"
          @click="search(item)">
          {{ item }}</div>
        <div v-if="collapsible"
          class="w-7.5 h-7.5 rounded-xs border-[0.5px] border-stroke-2 flex justify-center items-center"
          @click="historyExpanded = !historyExpanded">
          <svg-icon class="transition-transform duration-300" :class="{ 'rotate-180': historyExpanded }"
            name="chevron-down" :size="16" color="var(--icon-color)" />
        </div>
      </div>
    </section>
    <!-- 猜你想搜 -->
    <section v-if="guessList.length" class="mt-4">
      <div class="h-6 flex items-center justify-between">
        <h2 class="text-xs font-medium text-foreground">猜你想搜</h2>
        <svg-icon name="refresh" :size="20" color="var(--icon-color)" @click="refreshGuess" />
      </div>
      <div class="mt-3 grid grid-cols-2 gap-3">
        <div v-for="item in guessList" :key="item" class="truncate text-[13px] text-foreground-2" @click="search(item)">
          {{ item }}</div>
      </div>
    </section>
    <!-- 热搜榜 -->
    <section class="mt-4">
      <ranking-list v-bind="rankingData" />
    </section>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, watch, nextTick, onMounted } from 'vue';

import RankingList from '@/components/RankingList.vue';
import { useSuggestions } from '@/hooks/useSearchBar';

const historyList = ref([
  '李宁赤兔9 pro',
  '阿玛尼口红',
  'nike sportswear',
  'ipad 保护壳',
  'apple macbook neo',
  '平板散热支架',
  '石头岛冲锋衣',
  'kawasaki 夹克',
]);

const guessList = ref([
  '石头岛连帽夹克',
  '景德镇茶具盖碗',
  'mac mini m4',
  '项链纯银999',
  'voguo relay 西裤',
  '入秋外套',
  '小米平板8',
  'iphone 18 pro max',
]);

// 热搜榜数据
const rankingData = {
  title: '热搜榜',
  items: [
    { title: '大疆 OP4 云台相机', subtitle: '一寸万象 光影随行', image: '/search/img-1.png' },
    { title: 'TWM 机能感复古皮衣', subtitle: '硬核质感 经久耐看', image: '/search/img-2.png', badge: '新品发售' },
    { title: '圣罗兰小金条', subtitle: '丝滑质地 上嘴惊艳', image: '/search/img-3.png' },
    { title: '凯乐石冲锋衣', subtitle: '防不胜防 掌控赛场', image: '/search/img-4.png' },
    { title: '拉夫劳伦帽子', subtitle: '质感高级 通勤必备', image: '/search/img-5.png' },
    { title: '华为 Mate 90 Pro Max', subtitle: '麒麟九核 摄影两亿', image: '/search/img-6.png', badge: '万人搜过' },
    { title: '西太后女生腕表', subtitle: '光影流转 腕间艺术', image: '/search/img-7.png' },
    { title: 'Mardi 休闲卫衣', subtitle: '小雏菊印花 宽松百搭', image: '/search/img-8.png' },
    { title: 'LV 羊毛绒围巾', subtitle: '经典字母 秋冬必入', image: '/search/img-9.png' },
    { title: '适乐肤舒缓洗面奶', subtitle: '温和洁面 洗后不紧绷', image: '/search/img-10.png' },
  ],
};

const historyRef = ref<HTMLElement>();
const historyExpanded = ref(false);
const visibleCount = ref(0); // 收起时展示词条数
const HISTORY_ROWS = 2; // 收起时最大展示行数

const visibleHistory = computed(() => (
  historyExpanded.value ? historyList.value : historyList.value.slice(0, visibleCount.value)
));

const collapsible = computed(() => visibleCount.value < historyList.value.length);

watch(historyList, measure);

// 计算行数: 同一行的词条 offsetTop 相同，去重就是总行数（包含展开按钮在内）
function countRows() {
  const el = historyRef.value;
  return el ? new Set([...el.children].map((child) => (child as HTMLElement).offsetTop)).size : 0;
}

// 搜索历史发生变化时测量
async function measure() {
  visibleCount.value = historyList.value.length;
  await nextTick();
  // 渲染完计算实际占了几行，超行就逐条往回减到含展开按钮在内刚好 HISTORY_ROWS 行
  while (visibleCount.value > 0 && countRows() > HISTORY_ROWS) {
    visibleCount.value--;
    await nextTick();
  }
}

const clearHistory = () => { };

const refreshGuess = () => { };

const search = (_keyword: string) => { };

const { suggestions, setSuggestions } = useSuggestions();

onMounted(() => {
  measure();
  // 刷新页面 placeholder 丢失
  if (!suggestions.value.length) setSuggestions(guessList.value.slice(0, 1));
});
</script>

<style lang="scss" scoped>
@use './index.scss';
</style>