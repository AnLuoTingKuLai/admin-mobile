<template>
  <!-- 索引分组标题：滚动时吸顶，展示当前字母 -->
  <view
      class="u-index-anchor u-border-bottom"
      :ref="`u-index-anchor-${props.text}`"
      :style="{
        height: commonUtils.addUnit(props.height),
        backgroundColor: props.bgColor
      }"
  >
    <!-- 字母文案，颜色和字号由 props 控制 -->
    <text
        class="u-index-anchor__text"
        :style="{
          fontSize: commonUtils.addUnit(props.size),
          color: props.color
        }"
    >{{ text }}</text>
  </view>
</template>

<script setup lang="ts">
/**
 * 字母索引分组的吸顶标题。
 * 对外：text、height、size、color、bgColor。
 * 放在 ad-index-item 内，城市选择页用它展示 A/B/C 分组头。
 */
import commonUtils from '@/utils/modules/commonUtils';

// ====== Props / Emits ======

const props: any = defineProps({
  // 分组字母
  text: {
    type: String,
    default: ''
  },
  // 标题高度，空值走样式默认
  height: {
    type: String,
    default: ''
  },
  // 字母字号
  size: {
    type: String,
    default: ''
  },
  // 字母颜色
  color: {
    type: String,
    default: ''
  },
  // 标题背景色
  bgColor: {
    type: String,
    default: ''
  }
});
</script>

<style scoped lang="scss">
@mixin flex($direction: row) {
  /* #ifndef APP-NVUE */
  display: flex;
  /* #endif */
  flex-direction: $direction;
}

view, scroll-view, swiper-item {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  flex-grow: 0;
  flex-basis: auto;
  align-items: stretch;
  align-content: flex-start;
}

.u-index-anchor {
  position: sticky;
  top: 0;
  @include flex;
  align-items: center;
  z-index: 1;
  padding: 20rpx 30rpx;
  &__text {
    @include flex;
    align-items: center;
  }
}
</style>
