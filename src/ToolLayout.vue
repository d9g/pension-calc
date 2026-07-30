<template>
  <div class="tool-layout">
    <!-- 工具标题和描述（SEO 可见内容） -->
    <div class="tool-header">
      <h1 class="tool-title">{{ icon }} {{ title }}</h1>
      <p class="tool-desc">{{ description }}</p>
    </div>

    <!-- 桌面端：Google AdSense 广告位 -->
    <div class="ad-google-top hidden sm:block">
      <ins class="adsbygoogle tool-google-ad"
           style="display:block"
           data-ad-client="ca-pub-5265716494669088"
           data-ad-slot="auto"
           data-ad-format="auto"
           data-full-width-responsive="true"></ins>
    </div>

    <!-- 工具主体内容 -->
    <div class="tool-body">
      <slot></slot>
    </div>

    <!-- 桌面端：京东搜索框（橱窗已移至 App.vue 悬浮组件） -->
    <div v-if="jdSearchCode" class="tool-page-ads desktop-ads hidden sm:flex sm:items-start sm:gap-6">
      <div class="tool-ad-jd">
        <JdAdSlot :code="jdSearchCode" width="468px" />
      </div>
    </div>

    <!-- 移动端：京东搜索框 -->
    <div v-if="jdSearchMobile" class="tool-page-ads mobile-ads sm:hidden">
      <div class="tool-jd-search-mobile">
        <JdAdSlot :code="jdSearchMobile" width="100%" />
      </div>
    </div>

    <!-- 桌面端底部：京东推广卡片 -->
    <div v-if="jdPromo.length > 0" class="tool-jd-promo hidden sm:block">
      <h3 class="text-sm font-bold mb-3 text-[var(--color-text-secondary)]">🛒 京东优惠</h3>
      <div class="grid grid-cols-4 gap-3">
        <a v-for="jd in jdPromo" :key="jd.title" :href="jd.url" target="_blank" rel="noopener" class="tool-jd-promo-card no-underline">
          <div class="text-xl mb-1">{{ jd.icon }}</div>
          <div class="text-xs font-semibold jd-promo-title">{{ jd.title }}</div>
          <div class="text-xs text-[var(--color-text-secondary)]">{{ jd.desc }}</div>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import JdAdSlot from "./JdAdSlot.vue";
import { jdCodes } from "../data/jd-config.js";
import { jdPromo } from "../data/tools.js";

const props = defineProps({
  icon: { type: String, default: "🔧" },
  title: { type: String, default: "" },
  description: { type: String, default: "" }
});

const jdSearchCode = computed(() => jdCodes.searchBoxTool || "");
const jdSearchMobile = computed(() => jdCodes.searchBoxToolMobile || "");

</script>

<style scoped>
.tool-layout {
  width: 100%;
  box-sizing: border-box;
}

/* ===== 工具头部 ===== */
.tool-header {
  margin-bottom: 16px;
}
.tool-title {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 8px;
  color: var(--color-text);
}
.tool-desc {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  line-height: 1.5;
}

/* ===== Google 广告位 ===== */
.ad-google-top {
  margin-bottom: 16px;
  padding: 8px 0;
  min-height: 90px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.tool-google-ad {
  display: block;
  max-width: 100%;
  overflow: hidden;
}

/* ===== 工具主体 ===== */
.tool-body {
  margin-bottom: 24px;
}

/* ===== 桌面端广告行 ===== */
.tool-page-ads.desktop-ads {
  align-items: flex-start;
  padding: 16px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  margin-bottom: 20px;
}
.tool-ad-jd {
  flex: 0 0 auto;
}
.tool-ad-jd .jd-ad-slot iframe {
  width: 468px !important;
  max-width: 100% !important;
  height: 60px !important;
}
/* ===== 移动端京东搜索框 ===== */
.tool-jd-search-mobile {
  padding: 10px 12px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  margin-bottom: 16px;
  overflow: hidden;
}
.tool-jd-search-mobile .jd-ad-slot {
  width: 100% !important;
  max-width: 100% !important;
  overflow: hidden;
}
.tool-jd-search-mobile .jd-ad-slot iframe {
  width: 100% !important;
  max-width: 100% !important;
  height: 56px !important;
  display: block !important;
}

/* ===== 京东推广卡片 ===== */
.tool-jd-promo {
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid var(--color-border);
}
.tool-jd-promo-card {
  display: block;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid rgba(220, 38, 38, 0.15);
  background: linear-gradient(135deg, rgba(220, 38, 38, 0.03), transparent);
  text-align: center;
  color: var(--color-text);
  transition: all 0.2s;
}
.tool-jd-promo-card:hover {
  border-color: rgba(220, 38, 38, 0.4);
  background: linear-gradient(135deg, rgba(220, 38, 38, 0.06), transparent);
}
.jd-promo-title { color: #dc2626; }
.dark .jd-promo-title { color: #f87171; }

/* ===== 移动端适配 ===== */
@media (max-width: 639px) {
  .tool-title {
    font-size: 1.125rem;
  }
  .tool-desc {
    font-size: 0.8125rem;
  }
}
</style>
