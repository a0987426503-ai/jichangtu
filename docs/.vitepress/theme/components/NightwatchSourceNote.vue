<script setup lang="ts">
defineProps<{
  updatedAt?: string;
}>();
</script>

<template>
  <aside class="nw-source-note" aria-label="数据口径说明">
    <strong>口径与核验提示：</strong>
    <slot>
      套餐档位、配额与优惠码均按收录时服务商公开商店信息整理；最终结算价格、节点列表与优惠适用范围以各服务商官网实时结算页为准。首次选购建议先通过月付或短周期方案完成晚高峰（20:00—23:00）本地三网实际连通检验。
    </slot>
    <span v-if="updatedAt" class="nw-mono" style="margin-left: 6px; color: var(--nw-text-muted);">
      [记录校准：{{ updatedAt }}]
    </span>
  </aside>
</template>
