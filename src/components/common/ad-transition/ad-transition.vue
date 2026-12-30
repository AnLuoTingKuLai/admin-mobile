<template>
  <!-- 过渡动画容器：按 show 切换进场/离场，mode 决定动画类型 -->
  <view
      v-if="inited"
      class="u-transition"
      ref="u-transition"
      @tap="clickHandler"
      :class="classes"
      :style="[mergeStyle]"
  >
    <slot />
  </view>
</template>

<script setup lang="ts">
/**
 * 显隐过渡动画。
 * 对外：show、mode、duration、timingFunction、customStyle；事件 click 及动画生命周期事件。
 * 当前被 ad-index-list 用来淡入淡出字母提示。mode 支持 fade、zoom、slide-up 等。
 */
import { computed, ref, watch, nextTick } from 'vue';

// ====== 状态 ======

// 是否已初始化并挂载节点，离场结束后可卸掉
const inited = ref(false);
// 动画过程中的动态样式
const viewStyle = ref({});
// 当前动画阶段：enter / leave
const status = ref('');
// 本轮过渡是否已结束，避免重复收尾
const transitionEnded = ref(false);
// 当前是否处于展示流程
const display = ref(false);
// 当前动画 class，进场/离场过程中切换
const classes = ref('');

// ====== Props / Emits ======

const props: any = defineProps({
  // 是否展示组件
  show: {
    type: Boolean,
    default: false
  },
  // 使用的动画模式
  mode: {
    type: String,
    default: 'fade'
  },
  // 动画的执行时间，单位ms
  duration: {
    type: [String, Number],
    default: '300'
  },
  // 使用的动画过渡函数
  timingFunction: {
    type: String,
    default: 'ease-out'
  },
  // 每个组件都有的父组件传递的样式，可以为字符串或者对象形式
  customStyle: {
    type: [Object, String],
    default: () => ({})
  }
});
// ====== 计算与工具 ======

// 合并自定义样式与动画过程中的动态样式
const mergeStyle = computed(() => {
  return {
    // #ifndef APP-NVUE
    transitionDuration: `${props.duration}ms`,
    // display: `${this.display ? '' : 'none'}`,
    transitionTimingFunction: props.timingFunction,
    // #endif
    // 避免自定义样式影响到动画属性，所以写在viewStyle前面
    ...uni.$mq.addStyle(props.customStyle),
    ...viewStyle.value
  };
});

// 定义类名，通过给元素动态切换类名，赋予元素一定的css动画样式
const getClassNames = (name: any) => ({
  enter: `u-${name}-enter u-${name}-enter-active`,
  'enter-to': `u-${name}-enter-to u-${name}-enter-active`,
  leave: `u-${name}-leave u-${name}-leave-active`,
  'leave-to': `u-${name}-leave-to u-${name}-leave-active`
});
const emits = defineEmits(['click', 'beforeEnter', 'enter', 'afterEnter', 'beforeLeave', 'leave', 'afterLeave']);

// ====== 事件处理 ======

const clickHandler = () => {
  emits('click');
};
// vue版本的组件进场处理
const vueEnter = () => {
  // 动画进入时的类名
  const classNames = getClassNames(props.mode);
  // 定义状态和发出动画进入前事件
  status.value = 'enter';
  emits('beforeEnter');
  inited.value = true;
  display.value = true;
  classes.value = classNames.enter;
  nextTick(async () => {
    setTimeout(() => {
      // 标识动画尚未结束
      emits('enter');
      transitionEnded.value = false;
      // 组件动画进入后触发的事件
      emits('afterEnter');
      // 赋予组件enter-to类名
      classes.value = classNames['enter-to'];
    });
  });
};
// 动画离场处理
const vueLeave = () => {
  // 如果不是展示状态，无需执行逻辑
  if (!display.value) return;
  const classNames = getClassNames(props.mode);
  // 标记离开状态和发出事件
  status.value = 'leave';
  emits('beforeLeave');
  // 获得类名
  classes.value = classNames.leave;

  nextTick(() => {
    // 动画正在离场的状态
    transitionEnded.value = false;
    emits('leave');
    // 组件执行动画，到了执行的执行时间后，执行一些额外处理
    setTimeout(onTransitionEnd, props.duration);
    classes.value = classNames['leave-to'];
  });
};
// 完成过渡后触发
const onTransitionEnd = () => {
  // 如果已经是结束的状态，无需再处理
  if (transitionEnded.value) return;
  transitionEnded.value = true;
  // 发出组件动画执行后的事件
  emits(status.value === 'leave' ? 'afterLeave' : 'afterEnter');
  if (!props.show && props.display) {
    display.value = false;
    inited.value = false;
  }
};

// ====== 生命周期 / 监听 ======

// show 变化时执行进场或离场动画
watch(() => props.show,
  (newVal) => {
    newVal ? vueEnter() : vueLeave();
  },
  {
    immediate: true
  });
</script>

<style scoped lang="scss">
@mixin flex($direction: row) {
  /* #ifndef APP-NVUE */
  display: flex;
  /* #endif */
  flex-direction: $direction;
}
/* #ifndef APP-NVUE */
// 由于uView是基于nvue环境进行开发的，此环境中普通元素默认为flex-direction: column;
// 所以在非nvue中，需要对元素进行重置为flex-direction: column; 否则可能会表现异常
view, scroll-view, swiper-item {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  flex-grow: 0;
  flex-basis: auto;
  align-items: stretch;
  align-content: flex-start;
}
/* #endif */
/**
 * vue版本动画内置的动画模式有如下：
 * fade：淡入
 * zoom：缩放
 * fade-zoom：缩放淡入
 * fade-up：上滑淡入
 * fade-down：下滑淡入
 * fade-left：左滑淡入
 * fade-right：右滑淡入
 * slide-up：上滑进入
 * slide-down：下滑进入
 * slide-left：左滑进入
 * slide-right：右滑进入
 */

$u-zoom-scale: scale(0.95);

.u-fade-enter-active,
.u-fade-leave-active {
  transition-property: opacity;
}

.u-fade-enter,
.u-fade-leave-to {
  opacity: 0
}

.u-fade-zoom-enter,
.u-fade-zoom-leave-to {
  transform: $u-zoom-scale;
  opacity: 0;
}

.u-fade-zoom-enter-active,
.u-fade-zoom-leave-active {
  transition-property: transform, opacity;
}

.u-fade-down-enter-active,
.u-fade-down-leave-active,
.u-fade-left-enter-active,
.u-fade-left-leave-active,
.u-fade-right-enter-active,
.u-fade-right-leave-active,
.u-fade-up-enter-active,
.u-fade-up-leave-active {
  transition-property: opacity, transform;
}

.u-fade-up-enter,
.u-fade-up-leave-to {
  transform: translate3d(0, 100%, 0);
  opacity: 0
}

.u-fade-down-enter,
.u-fade-down-leave-to {
  transform: translate3d(0, -100%, 0);
  opacity: 0
}

.u-fade-left-enter,
.u-fade-left-leave-to {
  transform: translate3d(-100%, 0, 0);
  opacity: 0
}

.u-fade-right-enter,
.u-fade-right-leave-to {
  transform: translate3d(100%, 0, 0);
  opacity: 0
}

.u-slide-down-enter-active,
.u-slide-down-leave-active,
.u-slide-left-enter-active,
.u-slide-left-leave-active,
.u-slide-right-enter-active,
.u-slide-right-leave-active,
.u-slide-up-enter-active,
.u-slide-up-leave-active {
  transition-property: transform;
}

.u-slide-up-enter,
.u-slide-up-leave-to {
  transform: translate3d(0, 100%, 0)
}

.u-slide-down-enter,
.u-slide-down-leave-to {
  transform: translate3d(0, -100%, 0)
}

.u-slide-left-enter,
.u-slide-left-leave-to {
  transform: translate3d(-100%, 0, 0)
}

.u-slide-right-enter,
.u-slide-right-leave-to {
  transform: translate3d(100%, 0, 0)
}

.u-zoom-enter-active,
.u-zoom-leave-active {
  transition-property: transform
}

.u-zoom-enter,
.u-zoom-leave-to {
  transform: $u-zoom-scale
}

.u-transition {}
</style>
