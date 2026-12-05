<script setup lang="ts">
import { computed, ref } from 'vue';
import { withBase } from 'vitepress';
import { AFFILIATE_REL, PROVIDERS, type ProviderProfile } from '../../../data/affiliates';

type FilterMode = 'all' | 'core' | 'promo' | 'extended';

const props = withDefaults(
  defineProps<{
    defaultFilter?: FilterMode;
    showFilters?: boolean;
  }>(),
  {
    defaultFilter: 'all',
    showFilters: true
  }
);

const activeFilter = ref<FilterMode>(props.defaultFilter);
const copiedSlug = ref<string | null>(null);

const filterTabs: Array<{ key: FilterMode; label: string }> = [
  { key: 'all', label: '全部 15 家' },
  { key: 'core', label: '核心稳连梯队 (Top 6)' },
  { key: 'promo', label: '支持优惠码' },
  { key: 'extended', label: '备选扩展库 (#7～#15)' }
];

const filteredProviders = computed<ProviderProfile[]>(() => {
  if (activeFilter.value === 'core') {
    return PROVIDERS.filter((item) => item.rank <= 6);
  }
  if (activeFilter.value === 'promo') {
    return PROVIDERS.filter((item) => Boolean(item.promoCode));
  }
  if (activeFilter.value === 'extended') {
    return PROVIDERS.filter((item) => item.rank >= 7);
  }
  return PROVIDERS;
});

async function copyCode(item: ProviderProfile) {
  if (!item.promoCode) return;
  try {
    await navigator.clipboard.writeText(item.promoCode);
    copiedSlug.value = item.slug;
    setTimeout(() => {
      if (copiedSlug.value === item.slug) {
        copiedSlug.value = null;
      }
    }, 1800);
  } catch {
    copiedSlug.value = item.slug;
  }
}
</script>

<template>
  <section class="nw-board-section" aria-label="2026 机场推荐观测总榜">
    <div v-if="showFilters" class="nw-board-toolbar">
      <div class="nw-filter-tabs" role="tablist" aria-label="榜单筛选维度">
        <button
          v-for="tab in filterTabs"
          :key="tab.key"
          type="button"
          role="tab"
          :aria-selected="activeFilter === tab.key"
          class="nw-filter-tab"
          :class="{ 'is-active': activeFilter === tab.key }"
          @click="activeFilter = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>
      <div class="nw-board-count nw-tabular">
        当前显示 {{ filteredProviders.length }} / {{ PROVIDERS.length }} 家服务商
      </div>
    </div>

    <div class="nw-table-wrap">
      <table class="nw-rank-table">
        <thead>
          <tr>
            <th class="nw-col-rank">顺位</th>
            <th>品牌与定位</th>
            <th>套餐价格与配额摘要</th>
            <th>优惠码</th>
            <th class="nw-action-cell">官方注册入口</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="item in filteredProviders"
            :key="item.slug"
            :class="{ 'is-featured': item.rank === 1 }"
          >
            <td class="nw-col-rank">
              <span class="nw-rank-num" :class="{ 'is-top1': item.rank === 1 }">
                #{{ item.rank }}
              </span>
            </td>
            <td class="nw-brand-cell">
              <div class="nw-brand-name-row">
                <strong class="nw-brand-title">{{ item.name }}</strong>
                <span v-if="item.featuredTag" class="nw-tag-pill is-gold">
                  {{ item.featuredTag }}
                </span>
                <span v-else-if="item.rank <= 6" class="nw-tag-pill is-cyan">
                  核心梯队
                </span>
              </div>
              <a :href="withBase(item.profilePath)" class="nw-brand-sublink">
                查看档案与选型说明 →
              </a>
            </td>
            <td>
              <div class="nw-summary-list nw-tabular">
                <span v-for="(line, idx) in item.summaryLines" :key="idx">
                  {{ line }}
                </span>
              </div>
            </td>
            <td class="nw-promo-cell">
              <button
                v-if="item.promoCode"
                type="button"
                class="nw-code-chip"
                :title="`点击复制优惠码 ${item.promoCode}`"
                @click="copyCode(item)"
              >
                <span>{{ copiedSlug === item.slug ? '已复制' : item.promoCode }}</span>
              </button>
              <span v-else class="nw-code-chip is-neutral">
                {{ item.promoLabel }}
              </span>
            </td>
            <td class="nw-action-cell">
              <a
                :href="item.goPath"
                target="_blank"
                :rel="AFFILIATE_REL"
                class="nw-btn nw-btn-compact"
                :class="item.rank === 1 ? 'nw-btn-primary' : 'nw-btn-cyan'"
              >
                前往 {{ item.name }} 注册 / 选购
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
