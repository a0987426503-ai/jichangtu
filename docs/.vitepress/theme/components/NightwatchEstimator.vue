<script setup lang="ts">
import { computed, ref } from 'vue';
import { withBase } from 'vitepress';
import { AFFILIATE_REL, PRIMARY_PROVIDER, PROVIDERS } from '../../../data/affiliates';

type Scenario = 'daily' | 'ai' | 'streaming' | 'backup';
type CyclePref = 'monthly' | 'annual' | 'payg';

const monthlyGb = ref<number>(150);
const budgetYuan = ref<number>(45);
const scenario = ref<Scenario>('daily');
const cyclePref = ref<CyclePref>('monthly');

const scenarioOptions: Array<{ value: Scenario; label: string }> = [
  { value: 'daily', label: '日常查资料与办公' },
  { value: 'ai', label: 'AI 协作与开发接口' },
  { value: 'streaming', label: '4K 流媒体与视频' },
  { value: 'backup', label: '低频应急 / 双线兜底' }
];

const cycleOptions: Array<{ value: CyclePref; label: string }> = [
  { value: 'monthly', label: '月付起步（先试后定）' },
  { value: 'annual', label: '轻量年付小包' },
  { value: 'payg', label: '不限时按量备用包' }
];

const primaryMatch = computed(() => {
  if (cyclePref.value === 'payg' || scenario.value === 'backup') {
    if (budgetYuan.value >= 299) {
      return {
        tierName: '灵活包（¥299.00）',
        reason: '适合长周期大容量弹性池，无月度清零压力；结账可核验优惠码 HQ66。'
      };
    }
    if (budgetYuan.value >= 86) {
      return {
        tierName: '随行包（¥86.00）',
        reason: '中量移动备用流量包，适合出差、学术检索或双线容灾主备组合。'
      };
    }
    return {
      tierName: '备用包（¥39.00）',
      reason: '低门槛按量备用起点，适合作为第二条容灾线路或低频查资料工具。'
    };
  }

  if (cyclePref.value === 'annual' && monthlyGb.value <= 80) {
    return {
      tierName: '环球学生套餐（¥96.00）',
      reason: '适合轻量年付学习与日常网页检索需求，总投入控制在百元内。'
    };
  }

  if (monthlyGb.value >= 450 || budgetYuan.value >= 100) {
    return {
      tierName: '环球极客（¥128.00/月）或 环球尊享（¥69.00/月）',
      reason: '满足高频 4K 影音、跨境团队协作与多设备高并发月度配额。'
    };
  }
  if (monthlyGb.value >= 280 || budgetYuan.value >= 52) {
    return {
      tierName: '环球进阶（¥52.00/月）',
      reason: '兼顾 AI 编程、远程协作与流媒体解锁的均衡主力档位。'
    };
  }
  if (monthlyGb.value >= 180 || budgetYuan.value >= 39) {
    return {
      tierName: '环球畅游（¥39.00/月）',
      reason: '多设备常用主力档，适合日均 1～2 小时视频与高频检索。'
    };
  }
  if (monthlyGb.value >= 100 || budgetYuan.value >= 28) {
    return {
      tierName: '环球畅享（¥29.00/月）',
      reason: '标准入门主力档，配合 8 折码 HQ66 测试晚高峰表现极具性价比。'
    };
  }
  return {
    tierName: '环球轻享（¥19.00/月）',
    reason: '低成本月付试测起步，建议先在晚高峰 20:00—23:00 检验本地网络延迟。'
  };
});

const secondaryMatches = computed(() => {
  const candidates = PROVIDERS.filter((item) => item.rank >= 2 && item.rank <= 6);
  return candidates.map((provider) => {
    let pick = provider.packages[1] || provider.packages[0];
    if (cyclePref.value === 'annual') {
      pick = provider.packages.find((p) => p.cycle.includes('年付')) || pick;
    } else if (cyclePref.value === 'payg') {
      const paygPkg = provider.packages.find((p) => p.cycle.includes('按量') || p.cycle.includes('按次'));
      pick = paygPkg || pick;
    } else {
      const monthlyPkgs = provider.packages.filter((p) => p.cycle.includes('月付'));
      if (monthlyGb.value >= 400 && monthlyPkgs.length > 0) {
        pick = monthlyPkgs[monthlyPkgs.length - 1];
      } else if (monthlyGb.value >= 220 && monthlyPkgs.length >= 2) {
        pick = monthlyPkgs[1];
      } else if (monthlyPkgs.length >= 1) {
        pick = monthlyPkgs[0];
      }
    }
    return {
      provider,
      pick
    };
  });
});
</script>

<template>
  <div class="nw-estimator-grid">
    <div class="nw-card">
      <div class="nw-field">
        <div class="nw-field-label">
          <span>每月预计使用流量</span>
          <span class="nw-mono nw-tag-pill is-cyan">{{ monthlyGb }} GB / 月</span>
        </div>
        <input
          v-model.number="monthlyGb"
          type="range"
          min="30"
          max="600"
          step="10"
          class="nw-range"
        />
      </div>

      <div class="nw-field">
        <div class="nw-field-label">
          <span>单次预算参考</span>
          <span class="nw-mono nw-tag-pill is-gold">¥{{ budgetYuan }}</span>
        </div>
        <input
          v-model.number="budgetYuan"
          type="range"
          min="19"
          max="300"
          step="5"
          class="nw-range"
        />
      </div>

      <div class="nw-field">
        <div class="nw-field-label"><span>核心使用场景</span></div>
        <div class="nw-radio-group">
          <button
            v-for="opt in scenarioOptions"
            :key="opt.value"
            type="button"
            class="nw-radio-btn"
            :class="{ 'is-active': scenario === opt.value }"
            @click="scenario = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>

      <div class="nw-field">
        <div class="nw-field-label"><span>计费周期偏好</span></div>
        <div class="nw-radio-group">
          <button
            v-for="opt in cycleOptions"
            :key="opt.value"
            type="button"
            class="nw-radio-btn"
            :class="{ 'is-active': cyclePref === opt.value }"
            @click="cyclePref = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>
    </div>

    <div class="nw-card">
      <div class="nw-match-card is-primary">
        <div class="nw-match-head">
          <div>
            <span class="nw-tag-pill is-gold">{{ PRIMARY_PROVIDER.featuredTag }}</span>
            <strong style="margin-left: 8px; font-size: 1.05rem;">
              {{ PRIMARY_PROVIDER.name }} · {{ primaryMatch.tierName }}
            </strong>
          </div>
          <span v-if="PRIMARY_PROVIDER.promoCode" class="nw-code-chip">
            优惠码 {{ PRIMARY_PROVIDER.promoCode }}
          </span>
        </div>
        <p style="margin: 0 0 12px; font-size: 0.9rem; color: var(--nw-text-secondary);">
          {{ primaryMatch.reason }}
        </p>
        <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center;">
          <a
            :href="PRIMARY_PROVIDER.goPath"
            target="_blank"
            :rel="AFFILIATE_REL"
            class="nw-btn nw-btn-primary nw-btn-compact"
          >
            前往 {{ PRIMARY_PROVIDER.name }} 注册 / 选购
          </a>
          <a :href="withBase(PRIMARY_PROVIDER.profilePath)" class="nw-btn nw-btn-secondary nw-btn-compact">
            查看全系 11 档明细
          </a>
        </div>
      </div>

      <div style="font-size: 0.84rem; color: var(--nw-text-secondary); margin: 12px 0 8px;">
        核心梯队同档参考（最终价格与折扣以服务商结算页为准）：
      </div>

      <div v-for="entry in secondaryMatches.slice(0, 3)" :key="entry.provider.slug" class="nw-match-card">
        <div class="nw-match-head">
          <div>
            <strong>#{{ entry.provider.rank }} {{ entry.provider.name }}</strong>
            <span v-if="entry.pick" class="nw-mono" style="margin-left: 8px; font-size: 0.85rem; color: var(--nw-signal-cyan);">
              {{ entry.pick.name }}（{{ entry.pick.price }} / {{ entry.pick.quota }}）
            </span>
          </div>
          <a
            :href="entry.provider.goPath"
            target="_blank"
            :rel="AFFILIATE_REL"
            class="nw-btn nw-btn-cyan nw-btn-compact"
          >
            前往 {{ entry.provider.name }} 注册 / 选购
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
