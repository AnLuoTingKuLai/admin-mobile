<template>
  <!-- 自定义底部导航：按当前路由高亮首页 / 我的，点击后 switchTab -->
  <view
    class="tabbar"
    :style="[{[`--activeColor`]:activeColor},{[`--defaultConfig`]:defaultConfig}]"
  >
    <view
      v-for="(item, index) in tabbarPageList"
      :key="index"
      class="tabbar__item"
      :class="['tabbar__item', {'tabbar__item-active': currentPage === item.pagePath} ]"
      @click="onTabbarItemClick(item)"
    >
      <!-- 当前页用激活图标，其它页用默认 iconfont -->
      <template v-if="currentPage === item.pagePath">
        <image
          class="tabbar__item__icon"
          :src="item.activeIcon"
        ></image>
      </template>
      <template v-else>
        <text :class="['tabbar__item__icon custom-icon', {[item.defaultIcon]:true}]" />
      </template>

      <!-- 红点：仅第三项且 showDot 为真时展示，当前只有两项，预留扩展 -->
      <view
        v-if="item?.showDot && index === 2"
        class="tabbar__item__dot"
      />
      <!-- 导航文案 -->
      <view
        class="tabbar__item__text"
      >{{ item.text }}</view>
    </view>
  </view>
</template>

<script setup lang="ts">
/**
 * 自定义底部 Tab 导航。
 * 对外：activeColor、defaultConfig。
 * 约束：pages.json 开启 custom tabBar；仅渲染当前端 permissions 命中的项。
 */
import { computed, reactive } from 'vue';
import { onShow, onHide } from '@dcloudio/uni-app';

import homeSvg from '@/assets/iconfont/svg/custom-icon-SVg-03.svg';
import mySvg from '@/assets/iconfont/svg/custom-icon-SVg-04.svg';

// ====== 类型定义 ======

interface TabbarItem {
  defaultIcon: string;
  activeIcon: string;
  pagePath: string;
  text: string;
  permissions: string[];
  showDot?: boolean;
}

interface Props {
  activeColor?: string;
  defaultConfig?: string;
}

// ====== Props / Emits ======

const props = withDefaults(defineProps<Props>(), {
  activeColor: '#000',
  defaultConfig: '#666'
});

// ====== 常量 / 配置 ======

// 底部导航项：首页、我的；permissions 区分 H5 与微信小程序
const tabbarList:TabbarItem[] = [
  {
    defaultIcon: 'custom-icon-SVg-05',
    activeIcon: homeSvg,
    pagePath: '/pages/home/homePage',
    text: '首页',
    permissions: ['h5', 'mp-weixin']
  },
  {
    defaultIcon: 'custom-icon-SVg-06',
    activeIcon: mySvg,
    pagePath: '/pages/my/myPage',
    text: '我的',
    permissions: ['h5', 'mp-weixin']
  }
];
// 获取 tabbarList 中所有 pagePath 的联合类型
type PagePathUnion = typeof tabbarList[number]['pagePath'];

interface DataType {
  showDot: boolean;
}

// ====== 状态 ======

const data: DataType = reactive({
  showDot: false
});

// 按当前端过滤后的导航列表
const tabbarPageList = computed(() => {
  let evnPermission = '1';
  // #ifdef H5
  evnPermission = 'h5';
  // #endif
  // #ifndef H5
  evnPermission = 'mp-weixin';
  // #endif
  const barList = tabbarList.filter(barItem => {
    return barItem.permissions.includes(evnPermission);
  });
  return barList;
});

// 当前页面路径，用于高亮对应 tab
const currentPage = computed(():PagePathUnion => {
  const pages = getCurrentPages(); // 获取页面栈
  const currentPage = pages[pages.length - 1]; // 获取当前页面的实例对象
  let path = currentPage.route; // 获取当前页面的路径
  path = `/${path}`;
  return path;
});

// ====== 事件处理 ======

// 点击 tab：优先 switchTab，失败时降级 redirectTo
const onTabbarItemClick = async (info: any) => {
  data.showDot = false;
  try {
    await uni.$mq.route({
      type: 'switchTab',
      url: info.pagePath
    });
  } catch (err) {
    uni.$mq.route({
      type: 'redirectTo',
      url: info.pagePath
    });
  }
};

// ====== 生命周期 / 监听 ======

onShow(async () => {
});

onHide(() => {
});
</script>

<style lang="scss" scoped>
.tabbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #ffffff;
  padding-bottom:  var(--safe-area-inset-bottom);
  border-radius: 36rpx 36rpx 0rpx 0rpx;
  overflow: hidden;
  border: 2px solid #EEEEEE;
}
.tabbar__item {
  position: relative;
  padding: 20rpx 16rpx;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-direction: column;
  color: var(--defaultConfig);
  text-align: center;
  &.tabbar__item-active {
    color: var(--activeColor);

  }
  .tabbar__item__icon {
    width: 60rpx;
    height: 60rpx;
    font-size: 60rpx;
  }
  .tabbar__item__text {
    font-size: 24rpx;
    font-weight: bold;
    line-height: 24rpx;
     margin-top: 6rpx;
  }
  .tabbar__item__dot {
    position: absolute;
    right: 65rpx;
    top: 5rpx;
    width: 20rpx;
    height: 20rpx;
    background-color: red;
    border-radius: 50%;
  }
}

</style>
