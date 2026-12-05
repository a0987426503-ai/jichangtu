<script setup lang="ts">
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';
import { ARTICLE_MAP } from '../../../data/articles';

const { frontmatter } = useData();

const relatedArticles = computed(() => {
  const routePath = (frontmatter.value.routePath as string) || '/';
  const paths = ARTICLE_MAP[routePath]?.related || [];
  return paths
    .map((p) => ARTICLE_MAP[p])
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
});
</script>

<template>
  <section v-if="relatedArticles.length > 0" class="nw-related-section" aria-label="相关阅读">
    <h2>相关阅读</h2>
    <div class="nw-related-links">
      <a
        v-for="item in relatedArticles"
        :key="item.path"
        :href="withBase(item.path)"
        class="nw-related-item"
      >
        <span class="nw-related-item-section">{{ item.sectionTitle }}</span>
        <span class="nw-related-item-title">{{ item.h1 }}</span>
      </a>
    </div>
  </section>
</template>
