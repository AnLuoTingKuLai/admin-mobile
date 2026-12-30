<template>
  <!-- 自定义导航栏：状态栏占位 + 左中右内容，可选顶部背景图 -->
  <view
    class="ad-nav"
    :class="onlyBackBtn ? 'absolute' : 'relative'"
  >
    <!-- 状态栏占位：按系统 statusBarHeight 撑开，避免内容顶到刘海 -->
    <view
      class="ad-nav-statusbar-placeholder"
      :style="[{ height: statusBarHeight + 'px' }]"
    />
    <view
      class="ad-nav__content"
    >
      <!-- 左侧：返回按钮，或业务自定义 left 插槽（如首页城市入口） -->
      <view class="left">
        <uni-icons
          v-if="showBack"
          type="left"
          size="40rpx"
          :color="navBarTitleColor"
          @click="onBackClick"
        />
        <slot
          v-if="slots.left"
          name="left"
        />
      </view>
      <!-- 中间：优先 center 插槽；无插槽时展示 title，onlyBackBtn 时不展示标题 -->
      <view class="center">
        <slot
          v-if="slots.center"
          name="center"
        />
        <text
          v-else-if="!!title && !onlyBackBtn"
          class="title fb"
          :style="[{ color: navBarTitleColor }]"
        >{{ title }}</text>

      </view>
      <!-- 右侧：自定义 right 插槽；仅返回时补一块同宽占位，保证标题居中 -->
      <view class="right">
        <slot
          v-if="slots.right"
          name="right"
        />
        <view
          v-else-if="showBack"
          style="width: 40rpx;"
        />
      </view>
    </view>
    <!-- 导航背景图：showBac 开启后展示，未传图时走默认 nav_bac.png -->
    <image
      v-if="showBac"
      class="ad-nav-bac"
      :src="adNavBgImageSrc ||defaultBgImageSrc"
      mode="widthFix"
    />
  </view>
</template>

<script lang="ts" setup>
/**
 * 自定义导航栏。
 * 对外：title / showBack / showBac / onlyBackBtn / adNavBgImageSrc，以及 left、center、right 插槽。
 * 约束：pages.json 使用 custom 导航，页面需自行挂载本组件；返回时页面栈为空则回到首页。
 */
import { computed, useSlots } from 'vue';
import commonUtils from '@/utils/modules/commonUtils';

// ====== Props / Emits ======

const slots = useSlots();

const props: any = defineProps({

  // 是否显示顶部背景图
  showBac: {
    type: Boolean,
    default: false
  },
  // 标题和返回图标颜色
  navBarTitleColor: {
    type: String,
    default: '#000'
  },
  // 中间标题文字
  title: {
    type: String,
    default: ''
  },
  // 是否显示返回按钮
  showBack: {
    type: Boolean,
    default: false
  },
  // 仅保留返回按钮，导航栏改为绝对定位不占文档流
  onlyBackBtn: {
    type: Boolean,
    default: false
  },
  // 自定义导航背景图，空值时使用默认图
  adNavBgImageSrc: {
    type: String,
    default: ''
  }
});

// ====== 状态 ======

// 默认导航背景图，对应 static/common/nav_bac.png
const defaultBgImageSrc = commonUtils.concatWebPic('/common/nav_bac.png');

// ====== 计算与工具 ======

const isWeixin = () => {
  return /MicroMessenger/i.test(navigator.userAgent);
};

// 是否微信内 H5，用于判断自定义导航是否需要避让微信原生栏
const isWeixinH5 = computed(() => {
  // #ifdef H5
  try {
    if (isWeixin()) {
      return true;
    }
  } catch (e) {}
  // endif
  return false;
});

// 是否显示自定义菜单栏：非微信 H5 始终显示；微信 H5 在无返回按钮时显示
const isShowCustomBar = computed(() => {
  return !isWeixinH5.value ? true : !props.showBack;
});

// 状态栏高度，驱动顶部占位
const statusBarHeight = computed(() => {
  const data = uni.getSystemInfoSync().statusBarHeight;
  return data;
});

// ====== 事件处理 ======

// 点击返回：有上一页则返回，否则重启到首页
const onBackClick = () => {
  if (getCurrentPages().length > 1) {
    uni.navigateBack();
  } else {
    uni.reLaunch({ url: '/' });
  }
};
</script>

<style scoped lang="scss">
.ad-nav {
  width: 100%;
  &__content {
    position: relative;
    z-index: 2;
    padding: 0rpx 20rpx;
    padding-top: 10rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 44px;
    .left {
      display: flex;
      align-items: center;
    }
    .center {
      flex: 1;
      display: flex;
      justify-content: center;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      .title {
        font-size: 34rpx;
        max-width: 100%;
      }
    }
  }
  .ad-nav-bac {
    position: absolute;
    top: 0;
    width: 100%;
    z-index: -1;
  }
}
.relative {
  position: relative;
  // background-color: white;
}
.absolute {
  position: absolute;
}

</style>
