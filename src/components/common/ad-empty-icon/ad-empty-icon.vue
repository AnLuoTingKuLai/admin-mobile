<template>
  <!-- 图标型空态：上方图标或图片，下方提示文字；首页列表无数据时使用 -->
  <view class="adEmptyIcon">
    <!-- 图标区：icon 插槽优先；否则按 type 渲染 iconfont 或图片 -->
    <view class="adEmptyIcon__main">
      <slot name="icon">
        <template v-if="type === 'icon'">

          <text
            class="adEmptyIcon__main__icon custom-icon"
            :class="[icon]"
            :style="[{'fontSize':iconSize},{color:iconColor}]"
          ></text>
        </template>
        <template v-else>
          <image
            class="adEmptyIcon__main__image"
            :src="imageSrc"
            :style="[{'width':imageSize[0]},{'height':imageSize[1]}]"
          ></image>
        </template>

      </slot>
    </view>
    <!-- 文案区：text 插槽优先，否则展示 text -->
    <view class="adEmptyIcon__text">
      <slot name="text">
        <text :style="[{color:textColor}]">
          {{ text }}
        </text>

      </slot>
    </view>
  </view>
</template>

<script setup lang="ts">
/**
 * 图标空态组件。
 * 对外：type、icon、iconSize、iconColor、imageSrc、imageSize、text、textColor，以及 icon / text 插槽。
 * 首页 z-paging 空槽使用本组件展示「暂无数据」。
 */
import { ref, reactive, computed } from 'vue';

// ====== 类型定义 ======

type TwoStringArray<T extends string> = [T, T];
export interface Props {
  type?: string;
  icon?: string;
  iconSize?: string,
  iconColor: string;
  imageSrc?: string;
  imageSize?: TwoStringArray<string>;
  textColor:string;
  text?: string;
}

// ====== Props / Emits ======

const props = withDefaults(defineProps<Props>(), {
  icon: 'custom-icon-coupon',
  type: 'icon',
  text: '暂无数据',
  iconSize: '100rpx',
  iconColor: 'rgba(204, 204, 204, 1)',
  textColor: 'rgba(204, 204, 204, 1)',
  imageSrc: '',
  imageSize: () => (['100rpx', '100rpx'])
});

</script>

<style scoped lang="scss">
.adEmptyIcon {
  text-align: center;
  .adEmptyIcon__main {
    font-size: 36rpx;
  }
  .adEmptyIcon__text {
    margin-top: 32rpx;
    font-weight: 500;
    font-size: 28rpx;
  }
}
</style>
