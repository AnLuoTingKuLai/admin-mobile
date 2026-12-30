<template>
  <!-- 字母索引列表：中间可滚动分组，右侧字母条，滑动时弹出当前字母提示 -->
  <view class="u-index-list">
    <!-- 主列表：header / 默认 / footer 插槽，滚动时同步右侧高亮 -->
    <scroll-view
      ref="uList"
      :scroll-top="scrollTop"
      :scroll-into-view="scrollIntoView"
      :offset-accuracy="1"
      :style="{
        maxHeight: commonUtils.addUnit(scrollViewHeight)
      }"
      scroll-y
      @scroll="scrollHandler"
    >
      <view v-if="$slots.header">
        <slot name="header" />
      </view>
      <slot />
      <view v-if="$slots.footer">
        <slot name="footer" />
      </view>
    </scroll-view>
    <!-- 右侧字母索引条：触摸或滑动后滚动到对应分组 -->
    <view
      ref="u-index-list__letter"
      class="u-index-list__letter"
      :style="{ top: commonUtils.addUnit(letterInfo.top || 100) }"
      @touchstart="touchStart"
      @touchmove.stop.prevent="touchMove"
      @touchend.stop.prevent="touchEnd"
      @touchcancel.stop.prevent="touchEnd"
    >
      <view
        v-for="(item, index) in uIndexList"
        :key="index"
        class="u-index-list__letter__item"
        :style="{
          backgroundColor: activeIndex === index ? activeColor : 'transparent'
        }"
      >
        <text
          class="u-index-list__letter__item__index"
          :style="{color: activeIndex === index ? '#fff' : inactiveColor}"
        >{{ item }}</text>
      </view>
    </view>
    <!-- 滑动提示：触摸字母条期间显示当前字母 -->
    <ad-transition
      mode="fade"
      :show="touching"
      :custom-style="{
        position: 'fixed',
        right: '50px',
        top: commonUtils.addUnit(indicatorTop),
        zIndex: 2
      }"
    >
      <view
        class="u-index-list__indicator"
        :class="['u-index-list__indicator--show']"
        :style="{
          height: commonUtils.addUnit(indicatorHeight),
          width: commonUtils.addUnit(indicatorHeight)
        }"
      >
        <text class="u-index-list__indicator__text">{{ uIndexList[activeIndex] }}</text>
      </view>
    </ad-transition>
  </view>
</template>

<script setup lang="ts">
/**
 * 字母索引列表。
 * 对外：indexList、activeColor、inactiveColor、customNavHeight、childrenVdom；插槽 header / 默认 / footer。
 * 需配合 ad-index-item、ad-index-anchor 使用。城市选择页用它按字母定位城市。
 * 微信小程序下 scroll-into-view 对插槽 id 无效，改为根据 childrenVdom 计算 scrollTop。
 */
import { computed, ref, watch, getCurrentInstance, onMounted, nextTick } from 'vue';
import commonUtils from '@/utils/modules/commonUtils';

// ====== 常量 / 配置 ======

// eslint-disable-next-line vue/no-dupe-keys
// 未传 indexList 时默认使用 A-Z
const indexList = () => {
  const list = [];
  const charCodeOfA = 'A'.charCodeAt(0);
  for (let i = 0; i < 26; i++) {
    list.push(String.fromCharCode(charCodeOfA + i));
  }
  return list;
};

// ====== 状态 ======

// 当前高亮的字母下标，-1 表示未选中
const activeIndex = ref(-1);
const touchmoveIndex = ref(1);
const children = ref();
const anchors = ref();
const letterInfo = ref({
  height: 0,
  itemHeight: 0,
  top: 0
});

const indicatorHeight = ref(50);
// 是否正在触摸右侧字母条，控制中间字母提示显隐
const touching = ref(false);
const scrollTop = ref(0);
const scrollViewHeight = ref(0);
const sys = ref(uni.$mq.sys());
const scrolling = ref(false);
const header = ref(null);
const scrollIntoView = ref('');

// ====== Props / Emits ======

const props: any = defineProps({
  // 右边锚点非激活的颜色
  inactiveColor: {
    type: String,
    default: '#606266'
  },
  // 右边锚点激活的颜色
  activeColor: {
    type: String,
    default: '#5677fc'
  },
  // 索引字符列表，数组形式
  indexList: {
    type: Array,
    default: () => {
      return [];
    }
  },
  // 是否开启锚点自动吸顶
  sticky: {
    type: Boolean,
    default: true
  },
  // 自定义导航栏的高度
  customNavHeight: {
    type: [String, Number],
    default: 0
  },
  // 子分组实例列表，微信小程序滚动定位依赖其 getIndexItemRect
  childrenVdom: {
    type: [Object],
    default: () => ({})
  }
});

const childrenVdomData = ref([]);
// ====== 计算与工具 ======

// 实际渲染的字母列表：优先外部传入，否则用 A-Z
const uIndexList = computed(() => {
  return props.indexList.length ? props.indexList : indexList();
});
const indicatorTop = computed(() => {
  return Math.floor(letterInfo.value.top + letterInfo.value.itemHeight * activeIndex.value + letterInfo.value.itemHeight / 2 - indicatorHeight.value / 2);
});
const app = getCurrentInstance();

watch(() => uIndexList,
  () => {
    setTimeout(() => {
      setIndexListLetterInfo();
    });
  },
  {
    immediate: true
  });

// ====== 数据加载 ======

const init = () => {
  // 设置列表的高度为整个屏幕的高度
  // 减去this.customNavHeight，并将this.scrollViewHeight设置为maxHeight
  // 解决当u-index-list组件放在tabbar页面时,scroll-view内容较少时，还能滚动
  scrollViewHeight.value = sys.value.windowHeight - props.customNavHeight;
};
// ====== 事件处理 ======

const touchStart = (e: any) => {
  // 获取触摸点信息
  const touchStart = e.changedTouches[0];
  if (!touchStart) return;
  touching.value = true;
  const {
    pageY
  } = touchStart;
  // 根据当前触摸点的坐标，获取当前触摸的为第几个字母
  const currentIndex = getIndexListLetter(pageY);
  setValueForTouch(currentIndex);
};
const touchMove = (e: any) => {
  // 获取触摸点信息
  const touchMove = e.changedTouches[0];
  if (!touchMove) return;

  // 滑动结束后迅速开始第二次滑动时候 touching 为 false 造成不显示 indicator 问题
  if (!touching.value) {
    touching.value = true;
  }
  const {
    pageY
  } = touchMove;
  const currentIndex = getIndexListLetter(pageY);
  setValueForTouch(currentIndex);
};
const touchEnd = (e: any) => {
  uni.$mq.sleep(300).then(() => {
    touching.value = false;
  });
};
const getIndexListLetterRect = () => {
  return new Promise(resolve => {
    // 延时一定时间，以获取dom尺寸
    uni.$mq.getRect('.u-index-list__letter', app && app.proxy).then(size => {
      resolve(size);
    });
  });
};
const setIndexListLetterInfo = () => {
  getIndexListLetterRect().then((size: any) => {
    const {
      height
    } = size;
    const sys = uni.$mq.sys();
    const windowHeight = sys.windowHeight;
    let customNavHeight = 0;
    // 消除各端导航栏非原生和原生导致的差异，让索引列表字母对屏幕垂直居中
    if (customNavHeight === 0) {
      // #ifdef H5
      customNavHeight = sys.windowTop;
      // #endif
      // #ifndef H5
      // 在非H5中，为原生导航栏，其高度不算在windowHeight内，这里设置为负值，后面相加时变成减去其高度的一半
      customNavHeight = -((sys.statusBarHeight || 0) + 44);
      // #endif
    } else {
      customNavHeight = uni.upx2px(props.customNavHeight);
    }
    letterInfo.value = {
      height,
      // 为了让字母列表对屏幕绝对居中，让其对导航栏进行修正，也即往上偏移导航栏的一半高度
      top: (windowHeight - height) / 2 + customNavHeight / 2,
      itemHeight: Math.floor(height / uIndexList.value.length)
    };
  });
};
const getIndexListLetter = (pageY: number) => {
  const {
    top,
    height,
    itemHeight
  } = letterInfo.value;
  // 对H5的pageY进行修正，这是由于uni-app自作多情在H5中将触摸点的坐标跟H5的导航栏结合导致的问题
  // #ifdef H5
  pageY += uni.$mq.sys().windowTop;
  // #endif
  // 对第一和最后一个字母做边界处理，因为用户可能在字母列表上触摸到两端的尽头后依然继续滑动
  if (pageY < top) {
    return 0;
  } else if (pageY >= top + height) {
    // 如果超出了，取最后一个字母
    return uIndexList.value.length - 1;
  } else {
    // 将触摸点的Y轴偏移值，减去索引字母的top值，除以每个字母的高度，即可得到当前触摸点落在哪个字母上
    return Math.floor((pageY - top) / itemHeight);
  }
};
const setValueForTouch = (currentIndex: number) => {
  // 如果偏移量太小，前后得出的会是同一个索引字母，为了防抖，进行返回
  if (currentIndex === activeIndex.value) return;
  activeIndex.value = currentIndex;
  // #ifndef APP-NVUE || MP-WEIXIN
  // 在非nvue中，由于anchor和item都在u-index-item中，所以需要对index-item进行偏移
  scrollIntoView.value = `u-index-item-${uIndexList.value[currentIndex]}`;
  console.log(scrollIntoView.value);
  // #endif
  // #ifdef MP-WEIXIN
  // 微信小程序下，scroll-view的scroll-into-view属性无法对slot中的内容的id生效，只能通过设置scrollTop的形式去移动滚动条
  const vdom = childrenVdomData.value[currentIndex];
  scrollTop.value = vdom.top;
  // #endif
};
const scrollHandler = (e: any) => {
  if (touching.value || scrolling.value) return;
  // 每过一定时间取样一次，减少资源损耗以及可能带来的卡顿
  scrolling.value = true;
  setTimeout(() => {
    scrolling.value = false;
  }, 10);
  let scrollTop = 0;
  const len = children.value.length;
  const children2: any = children.value;
  // 非nvue通过detail获取滚动条位移
  scrollTop = e.detail.scrollTop;
  // for (let i = 0; i < len; i++) {
  //   const item = children2[i];
  //   const nextItem = children2[i + 1];
  //   // 如果滚动条高度小于第一个item的top值，此时无需设置任意字母为高亮
  //   if (scrollTop <= children2[0].top || scrollTop >= children2[len - 1].top + children2[len -
  //   1].height) {
  //     activeIndex.value = -1;
  //     break;
  //   } else if (!nextItem) {
  //     // 当不存在下一个item时，意味着历遍到了最后一个
  //     activeIndex.value = len - 1;
  //     break;
  //   } else if (scrollTop > item.top && scrollTop < nextItem.top) {
  //     activeIndex.value = i;
  //     break;
  //   }
  // }
  activeIndex.value = -1;
};

// ====== 生命周期 / 监听 ======

onMounted(async () => {
  children.value = [];
  anchors.value = [];
  childrenVdomData.value = [];
  init();
  setIndexListLetterInfo();

  // #ifdef MP-WEIXIN
  await nextTick();
  let firstNodeTop = 0;
  setTimeout(() => {
    props.childrenVdom.forEach(async (vDom, index) => {
      const vDomData = await vDom.getIndexItemRect();
      if (index === 0) {
        firstNodeTop = vDomData.top;
      }
      vDomData.top = vDomData.top - firstNodeTop;
      childrenVdomData.value.push(vDomData);
    });
    console.log('childrenVdomData====', childrenVdomData);
  }, 1000);
  // #endif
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

.u-index-list {

  &__letter {
    position: fixed;
    right: 0;
    text-align: center;
    z-index: 3;
    padding: 0 6px;

    &__item {
      width: 16px;
      height: 16px;
      border-radius: 100px;
      margin: 1px 0;
      @include flex;
      align-items: center;
      justify-content: center;

      &--active {
        background-color: #3c9cff;
      }

      &__index {
        font-size: 12px;
        text-align: center;
        line-height: 12px;
      }
    }
  }

  &__indicator {
    width: 50px;
    height: 50px;
    border-radius: 100px 100px 0 100px;
    text-align: center;
    color: #ffffff;
    background-color: #c9c9c9;
    transform: rotate(-45deg);
    @include flex;
    justify-content: center;
    align-items: center;

    &__text {
      font-size: 28px;
      line-height: 28px;
      font-weight: bold;
      color: #fff;
      transform: rotate(45deg);
      text-align: center;
    }
  }
}
</style>
