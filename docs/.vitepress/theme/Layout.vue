<script setup lang="ts">
import { computed, ref } from 'vue';
import { Content, useData, withBase } from 'vitepress';
import { SITE_CONFIG } from '../../data/site';
import { ARTICLE_MAP } from '../../data/articles';
import NightwatchSearch from './components/NightwatchSearch.vue';
import NightwatchFaqBlock from './components/NightwatchFaqBlock.vue';
import NightwatchRelated from './components/NightwatchRelated.vue';

const { theme, frontmatter } = useData();
const mobileNavOpen = ref(false);

const routePath = computed(() => (frontmatter.value.routePath as string) || '/');
const articleMeta = computed(() => ARTICLE_MAP[routePath.value]);

const navItems = computed<Array<{ text: string; link: string }>>(
  () => theme.value.nav || []
);

const breadcrumbs = computed(() => {
  const rp = routePath.value;
  if (rp === '/') return [];
  const items: Array<{ text: string; link?: string }> = [{ text: '首页', link: '/' }];
  const segments = rp.split('/').filter(Boolean);
  if (segments.length >= 1) {
    const sectionKey = segments[0].replace(/\.html$/, '');
    const sectionMeta = ARTICLE_MAP[`/${sectionKey}/`];
    if (sectionMeta && rp !== `/${sectionKey}/`) {
      items.push({ text: sectionMeta.sectionTitle, link: `/${sectionKey}/` });
      items.push({ text: articleMeta.value?.h1 || frontmatter.value.title || rp });
    } else {
      items.push({ text: articleMeta.value?.sectionTitle || articleMeta.value?.h1 || rp });
    }
  }
  return items;
});

function isNavActive(link: string): boolean {
  if (link === '/') return routePath.value === '/';
  return routePath.value.startsWith(link);
}
</script>

<template>
  <div class="nw-shell">
    <header class="nw-header">
      <div class="nw-container nw-header-inner">
        <a :href="withBase('/')" class="nw-brand">
          <span class="nw-brand-mark">NW</span>
          <span>{{ SITE_CONFIG.brand }}</span>
          <span v-if="SITE_CONFIG.subbrand" class="nw-brand-sub">{{ SITE_CONFIG.subbrand }}</span>
        </a>

        <nav class="nw-nav" :class="{ 'is-open': mobileNavOpen }" aria-label="主导航">
          <a
            v-for="item in navItems"
            :key="item.link"
            :href="withBase(item.link)"
            class="nw-nav-link"
            :class="{ 'is-active': isNavActive(item.link) }"
            @click="mobileNavOpen = false"
          >
            {{ item.text }}
          </a>
        </nav>

        <div class="nw-header-actions">
          <NightwatchSearch />
          <button
            type="button"
            class="nw-mobile-toggle"
            :aria-expanded="mobileNavOpen"
            @click="mobileNavOpen = !mobileNavOpen"
          >
            菜单
          </button>
        </div>
      </div>
    </header>

    <main class="nw-main">
      <div class="nw-container">
        <nav v-if="breadcrumbs.length > 0" class="nw-breadcrumb" aria-label="面包屑导航">
          <template v-for="(crumb, idx) in breadcrumbs" :key="idx">
            <span v-if="idx > 0" class="nw-breadcrumb-sep">/</span>
            <a v-if="crumb.link" :href="withBase(crumb.link)">{{ crumb.text }}</a>
            <span v-else>{{ crumb.text }}</span>
          </template>
        </nav>

        <article class="nw-article nw-prose" data-pagefind-body>
          <div v-if="articleMeta && routePath !== '/'" class="nw-article-meta-bar">
            <span class="nw-tag-pill">{{ articleMeta.sectionTitle }}</span>
            <span class="nw-mono">校准更新：{{ articleMeta.updatedAt }}</span>
          </div>

          <Content />

          <NightwatchFaqBlock />
          <NightwatchRelated />
        </article>
      </div>
    </main>

    <footer class="nw-footer">
      <div class="nw-container nw-footer-grid">
        <div>
          <div style="color: var(--nw-text-primary); font-weight: 700; margin-bottom: 6px;">
            {{ SITE_CONFIG.subbrand ? `${SITE_CONFIG.brand} · ${SITE_CONFIG.subbrand}` : SITE_CONFIG.brand }}
          </div>
          <p style="margin: 0 0 6px; max-width: 72ch;">
            本站内容聚焦跨境网络节点参数整理、协议机制观察与多端客户端配置，不冒充任何服务商官方；所有套餐价格、配额与优惠规则以服务商结算页实时展示为准。部分站外注册入口包含推广标识，用于支持站点持续维护与内容更新。
          </p>
          <p style="margin: 0;">
            商务纠错与站务联系（Telegram）：<span class="nw-mono" style="color: var(--nw-signal-cyan);">{{ SITE_CONFIG.telegram }}</span>
          </p>
        </div>
        <div class="nw-footer-links">
          <a :href="withBase('/nightwatch/')">观测总榜</a>
          <a :href="withBase('/profiles/huanqiuti.html')">环球梯档案</a>
          <a :href="withBase('/estimator/')">选型测算器</a>
          <a :href="withBase('/about.html')">关于与合规说明</a>
          <a :href="withBase('/sitemap.html')">站点地图</a>
        </div>
      </div>
    </footer>
  </div>
</template>
