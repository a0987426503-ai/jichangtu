<script setup lang="ts">
defineProps<{
  label?: string;
}>();
</script>

<template>
  <aside class="nw-lead-box" aria-label="核心结论直答">
    <div class="nw-lead-title">{{ label || '夜航观察结论直答' }}</div>
    <div class="nw-lead-body">
      <slot />
    </div>
  </aside>
</template>
