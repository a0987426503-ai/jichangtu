<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { withBase } from 'vitepress';
import { ARTICLES } from '../../../data/articles';
import { PROVIDERS } from '../../../data/affiliates';

interface SearchHit {
  title: string;
  url: string;
  excerpt: string;
}

const isOpen = ref(false);
const query = ref('');
const results = ref<SearchHit[]>([]);
const usingPagefind = ref(false);
let pagefindApi: {
  search: (q: string) => Promise<{
    results: Array<{ data: () => Promise<{ url: string; meta?: { title?: string }; excerpt?: string }> }>;
  }>;
} | null = null;

const fallbackCorpus = computed(() => {
  const articleEntries = ARTICLES.map((a) => ({
    title: a.h1,
    url: withBase(a.path),
    text: `${a.title} ${a.h1} ${a.description} ${a.keywords.join(' ')}`,
    excerpt: a.description
  }));

  const providerEntries = PROVIDERS.map((p) => ({
    title: `#${p.rank} ${p.name}（${p.promoLabel}）`,
    url: withBase(p.profilePath),
    text: `${p.name} ${p.positioning} ${p.summaryLines.join(' ')} ${p.promoCode || ''} ${p.bestFor}`,
    excerpt: p.positioning
  }));

  return [...articleEntries, ...providerEntries];
});

async function ensurePagefind() {
  if (pagefindApi || typeof window === 'undefined' || window.location.protocol === 'file:') {
    return;
  }
  try {
    const pfUrl = `${window.location.origin}/pagefind/pagefind.js`;
    const mod = await import(/* @vite-ignore */ pfUrl);
    if (mod && typeof mod.search === 'function') {
      pagefindApi = mod;
      usingPagefind.value = true;
    }
  } catch {
    usingPagefind.value = false;
  }
}

async function runSearch(q: string) {
  const trimmed = q.trim();
  if (!trimmed) {
    results.value = [];
    return;
  }

  await ensurePagefind();
  if (pagefindApi) {
    try {
      const searchRes = await pagefindApi.search(trimmed);
      const top = searchRes.results.slice(0, 10);
      const loaded = await Promise.all(top.map((item) => item.data()));
      results.value = loaded.map((d) => ({
        title: d.meta?.title || d.url,
        url: d.url,
        excerpt: (d.excerpt || '').replace(/<[^>]+>/g, '')
      }));
      return;
    } catch {
      // Fall back to local index
    }
  }

  const lower = trimmed.toLowerCase();
  results.value = fallbackCorpus.value
    .filter((entry) => entry.text.toLowerCase().includes(lower))
    .slice(0, 10)
    .map((entry) => ({
      title: entry.title,
      url: entry.url,
      excerpt: entry.excerpt
    }));
}

watch(query, (val) => {
  runSearch(val);
});

function handleKeydown(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    isOpen.value = !isOpen.value;
  } else if (e.key === 'Escape' && isOpen.value) {
    isOpen.value = false;
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<template>
  <div>
    <button
      type="button"
      class="nw-search-trigger"
      aria-label="全站搜索"
      @click="isOpen = true"
    >
      <span>全站检索</span>
      <kbd class="nw-search-kbd">Ctrl K</kbd>
    </button>

    <div
      v-if="isOpen"
      class="nw-search-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="站内检索"
      @click.self="isOpen = false"
    >
      <div class="nw-search-modal">
        <div class="nw-search-head">
          <input
            v-model="query"
            type="search"
            class="nw-search-input"
            placeholder="搜索机场品牌、优惠码、客户端（Clash / 小火箭 / v2rayN）或线路协议..."
            autofocus
          />
          <button type="button" class="nw-btn nw-btn-secondary nw-btn-compact" @click="isOpen = false">
            关闭
          </button>
        </div>

        <div v-if="query.trim() && results.length === 0" style="color: var(--nw-text-secondary); font-size: 0.9rem; padding: 12px 4px;">
          未找到与“{{ query }}”直接匹配的记录，可尝试输入“环球梯”“HQ66”“Clash”或“月付”。
        </div>

        <div v-else-if="results.length > 0" class="nw-search-results">
          <a
            v-for="(hit, idx) in results"
            :key="idx"
            :href="hit.url"
            class="nw-search-hit"
            @click="isOpen = false"
          >
            <div class="nw-search-hit-title">{{ hit.title }}</div>
            <div class="nw-search-hit-excerpt">{{ hit.excerpt }}</div>
          </a>
        </div>

        <div v-else style="color: var(--nw-text-secondary); font-size: 0.85rem; padding: 6px 2px;">
          快捷检索词：环球梯、HQ66、Clash Verge、Shadowrocket、sing-box、不限时流量包、晚高峰
        </div>
      </div>
    </div>
  </div>
</template>
