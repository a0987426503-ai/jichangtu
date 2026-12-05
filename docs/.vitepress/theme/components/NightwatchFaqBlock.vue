<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import { ARTICLE_MAP } from '../../../data/articles';

const { frontmatter } = useData();

const faqs = computed(() => {
  const routePath = (frontmatter.value.routePath as string) || '/';
  return ARTICLE_MAP[routePath]?.faqs || [];
});
</script>

<template>
  <section v-if="faqs.length > 0" class="nw-faq-section" aria-label="常见问题">
    <h2>常见问题解答（FAQ）</h2>
    <div class="nw-faq-list">
      <article v-for="(faq, idx) in faqs" :key="idx" class="nw-faq-item">
        <h3 class="nw-faq-q">{{ faq.question }}</h3>
        <p class="nw-faq-a">{{ faq.answer }}</p>
      </article>
    </div>
  </section>
</template>
