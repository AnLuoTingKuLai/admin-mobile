<template>
  <!-- 通用卡片：可选头图延伸、角标、标题、主体和底部区域 -->
  <view class="adCard">
    <!-- 卡片顶部延伸条：仅传入 headExtend 插槽时展示 -->
    <view
      v-if="slots.headExtend"
      class="cardHeadExtend"
    >
      <slot name="headExtend"></slot>
    </view>
    <view class="cardContainert">
      <!-- 右上角标：仅传入 tag 插槽时展示，颜色由 tagColor / tagBgColor 控制 -->
      <view
        v-if="slots.tag"
        class="cardContainert__tag"
        :style="[{
          color: tagColor
        },{
          '--tagBgColor': tagBgColor
        }]"
      >
        <slot name="tag"></slot>
      </view>
      <!-- 卡片标题：head 插槽优先，否则用 headTitle / headTitle 插槽 -->
      <view
        v-if="slots.head || slots.headTitle || headTitle"
        class="cardContainert__head"
      >
        <slot
          name="head"
        >
          <view class="cardContainert__head__title">
            <slot name="headTitle">{{ headTitle }}</slot>
          </view>
        </slot>
      </view>
      <!-- 卡片主体：默认插槽；notCardMainPadding 时去掉内边距，由内容自己控制 -->
      <view
        class="cardContainert__main"
        :class="[{'cardContainert__main-notPadding': notCardMainPadding}]"
      >
        <slot></slot>
      </view>
      <!-- 主体与底部分割：需要 showDivide 且存在 bottom 插槽 -->
      <view
        v-if="showDivide && slots.bottom"
        class="cardContainert__divider"
      >
        <view class="cardContainert__divider__link" />
      </view>
      <!-- 卡片底部：仅传入 bottom 插槽时展示 -->
      <view
        v-if="slots.bottom"
        class="cardContainert__bottom"
      >
        <slot name="bottom"></slot>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
/**
 * 通用卡片容器。
 * 对外：headTitle、showDivide、tagColor、tagBgColor、notCardMainPadding，以及默认 / head / tag / bottom / headExtend 插槽。
 * 当前首页影票卡、我的页菜单卡都走这个容器。
 */
import { useSlots } from 'vue';

// ====== 状态 ======

const slots = useSlots();

// ====== Props / Emits ======

interface Props {
  showDivide?: boolean;
  headTitle?: string;
  tagBgColor: string;
  tagColor: string;
  notCardPadding?: boolean;
  notCardMainPadding?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showDivide: false,
  showTag: false,
  tagBgColor: '#ADFF71',
  tagColor: '',
  headTitle: '',
  notCardPadding: false,
  notCardMainPadding: false
});
</script>

<style scoped lang="scss">
@use "@/assets/theme/index.scss";
@use "@/assets/theme/index.scss" as theme;

  $theme-title-color: theme.$theme-title-color;
  $theme-bg2-color: theme.$theme-bg2-color;
  $titleColor: $theme-title-color;
  $cardContainert-divider-bg: #A0A0A0;
  $card-containerPadding:16rpx  26rpx;
  $card-tagPadding:16rpx  28rpx;
  $card-bgColor: #fff;

.cardHeadExtend {
  position: relative;
  top: 16rpx;
  padding: $card-tagPadding;
  padding-bottom: 36rpx;
  border-radius: 18rpx 18rpx 0 0 ;
  background: linear-gradient(90deg, #7D7D7D, #303030);
  color: #fff;
}

// .adCard {
//  & + .adCard {
//     margin-top: 20rpx;
//   }
// }
.cardContainert{

  position: relative;
  $textColor: theme.$theme-text-color;
  border-radius: 18rpx;
  overflow: hidden;
  background-color: $card-bgColor;

  .cardContainert__tag {
    position: absolute;
    right: 0;
    top: 0;
    min-width: 100rpx;
    min-height: 31rpx;
    padding: 6rpx 12rpx;
    font-size: 24rpx;
    color: $theme-title-color;
    border-radius: 0 18rpx 0 18rpx;
    background: var(--tagBgColor);
    text-align: center;
    font-weight: 500;
     &:after {
       content: "";
       position: absolute;
       top: -11rpx;
       left: -8rpx;
       width: 28rpx;
       height: 55rpx;
       transform: rotate(-33deg);
       background: var(--tagBgColor);
       border-radius:  0 0 18rpx 18rpx ;
    }
  }

  .cardContainert__head {
    padding: $card-containerPadding;

    .cardContainert__head__title {
      font-size: 30rpx;
      color: $titleColor;
      font-weight: 500;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 450rpx;
    }
  }
  .cardContainert__main {
    padding: $card-containerPadding;
    &.cardContainert__main-notPadding {
      padding: 0;
      ::v-deep .mq-car-main {
        padding: $card-containerPadding;
      }
    }

  }
  .cardContainert__divider {
    $rowHeightSize: 14rpx;
    position: relative;
    overflow: hidden;
    height: $rowHeightSize;
    padding: 7px 14rpx;
    height: 2px;
    .cardContainert__divider__link {
      border-bottom: 1rpx dashed $cardContainert-divider-bg;
      margin: 0 16rpx;
    }
    &:after {
       content: "";
       position: absolute;
       top:50%;
       left: 0;
       transform: translate(-50%, -50%);
        height:  calc($rowHeightSize * 2);
        width:  calc($rowHeightSize * 2);
        background-color:#F3F5F7;
        border-radius:50%;
    }
    &:before {
       content: "";
       position: absolute;
       top:50%;
       right: 0;
        transform: translate(50%, -50%);
        height: calc($rowHeightSize * 2);
        width:  calc($rowHeightSize * 2);
        background-color:#F3F5F7;
        border-radius:50%;
    }

  }
  .cardContainert__bottom {
     padding: $card-containerPadding;
  }
}
</style>
