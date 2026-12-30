<template>
  <!-- 骨架屏：loading 时展示占位块，结束后渲染默认插槽真实内容 -->
  <view class="u-skeleton">
    <view
      v-if="props.loading"
      ref="u-skeleton__wrapper"
      class="u-skeleton__wrapper"
      style="display: flex; flex-direction: row;"
    >
      <!-- 头像占位：avatar 开启时展示 -->
      <view
        v-if="props.avatar"
        class="u-skeleton__wrapper__avatar"
        :class="[`u-skeleton__wrapper__avatar--${props.avatarShape}`, props.animate && 'animate']"
        :style="{
          height: commonUtils.addUnit(props.avatarSize),
          width: commonUtils.addUnit(props.avatarSize)
        }"
      ></view>
      <!-- 文本占位：可选标题条 + 多行段落条 -->
      <view
        ref="skeletonWrapperContent"
        class="u-skeleton__wrapper__content"
        style="flex: 1;"
      >
        <!-- 标题占位条 -->
        <view
          v-if="props.title"
          class="u-skeleton__wrapper__content__title"
          :style="{
            width: uTitleWidth,
            height: uTitleHeight,
          }"
          :class="[props.animate && 'animate']"
        ></view>
        <!-- 段落占位条，行数由 rows 决定 -->
        <view
          v-for="(item, index) in rowsArray"
          :key="index"
          class="u-skeleton__wrapper__content__rows"
          :class="[props.animate && 'animate']"
          :style="{
            width: item.width,
            height: item.height,
            marginTop: item.marginTop
          }"
        >

        </view>
      </view>
    </view>
    <!-- 加载完成后展示真实内容 -->
    <slot v-else />
  </view>
</template>

<script setup lang="ts">
/**
 * 骨架屏占位。
 * 对外：loading、animate、rows、rowsWidth、rowsHeight、title、avatar 等；loading 为 false 时渲染默认插槽。
 * 当前城市选择页在数据未就绪时展示。
 */
import { computed, onMounted, ref, watch, getCurrentInstance } from 'vue';
import commonUtils from '@/utils/modules/commonUtils';

// ====== 状态 ======

// 内容区实测宽度，用于把百分比宽度换算成 px
const width = ref();
const skeletonWrapperContent = ref();

// ====== Props / Emits ======

const props: any = defineProps({
  // 是否展示骨架组件
  loading: {
    type: Boolean,
    default: true
  },
  // 是否开启动画效果
  animate: {
    type: Boolean,
    default: true
  },
  // 段落占位图行数
  rows: {
    type: [String, Number],
    default: 0
  },
  // 段落占位图的宽度
  rowsWidth: {
    type: [String, Number, Array],
    default: '100%'
  },
  // 段落占位图的高度
  rowsHeight: {
    type: [String, Number, Array],
    default: 18
  },
  // 是否展示标题占位图
  title: {
    type: Boolean,
    default: true
  },
  // 段落标题的宽度
  titleWidth: {
    type: [String, Number],
    default: '50%'
  },
  // 段落标题的高度
  titleHeight: {
    type: [String, Number],
    default: 18
  },
  // 是否展示头像占位图
  avatar: {
    type: Boolean,
    default: false
  },
  // 头像占位图大小
  avatarSize: {
    type: [String, Number],
    default: 32
  },
  // 头像占位图的形状，circle-圆形，square-方形
  avatarShape: {
    type: String,
    default: 'circle'
  }
});

// ====== 计算与工具 ======

// 按 rows / rowsWidth / rowsHeight 生成每一行占位尺寸
const rowsArray = computed(() => {
  if (/%$/.test(props.rowsHeight)) {
    uni.$mq.logger.error('rowsHeight参数不支持百分比单位');
  }
  const rows = [];
  for (let i = 0; i < props.rows; i++) {
    const item: any = {};
    // 需要预防超出数组边界的情况
    const rowWidth = uni.$mq.test.array(props.rowsWidth)
      ? (props.rowsWidth[i] || (i === props.row - 1 ? '70%' : '100%'))
      : i ===
        props.rows - 1
        ? '70%'
        : props.rowsWidth;
    const rowHeight = uni.$mq.test.array(props.rowsHeight) ? (props.rowsHeight[i] || '18px') : props.rowsHeight;
    // 如果有title占位图，第一个段落占位图的外边距需要大一些，如果没有title占位图，第一个段落占位图则无需外边距
    // 之所以需要这么做，是因为weex的无能，以提升性能为借口不支持css的一些伪类
    item.marginTop = !props.title && i === 0 ? 0 : props.title && i === 0 ? '20px' : '12px';
    // 如果设置的为百分比的宽度，转换为px值，因为nvue不支持百分比单位
    if (/%$/.test(rowWidth)) {
      // 通过parseInt提取出百分比单位中的数值部分，除以100得到百分比的小数值
      item.width = uni.$mq.addUnit(props.width * parseInt(rowWidth) / 100);
    } else {
      item.width = uni.$mq.addUnit(rowWidth);
    }
    item.height = uni.$mq.addUnit(rowHeight);
    rows.push(item);
  }
  // console.log(rows);
  return rows;
});

const uTitleWidth = computed(() => {
  let tWidth: any = 0;
  if (/%$/.test(props.titleWidth)) {
    // 通过parseInt提取出百分比单位中的数值部分，除以100得到百分比的小数值
    tWidth = uni.$mq.addUnit(props.width * parseInt(props.titleWidth) / 100);
  } else {
    tWidth = uni.$mq.addUnit(props.titleWidth);
  }
  return uni.$mq.addUnit(tWidth);
});
const uTitleHeight = computed(() => {
  return commonUtils.addUnit(props.titleHeight);
});

// ====== 生命周期 / 监听 ======

watch(() => props.loading,
  () => {
    getComponentWidth();
  });

const init = () => {
  getComponentWidth();
};

// 读取内容区宽度，供百分比占位换算
const getComponentWidth = async () => {
  setTimeout(() => {
    const app = getCurrentInstance();
    uni.$mq.getRect('.u-skeleton__wrapper__content', app && app.proxy).then((size: { width: any; }) => {
      width.value = size.width;
    });
  }, 20);
};

onMounted(() => {
  init();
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
@mixin background {
  /* #ifdef APP-NVUE */
  background-color: #F1F2F4;
  /* #endif */
  /* #ifndef APP-NVUE */
  background: linear-gradient(90deg, #F1F2F4 25%, #e6e6e6 37%, #F1F2F4 50%);
  background-size: 400% 100%;
  /* #endif */
}

.u-skeleton {
  flex: 1;

  &__wrapper {
    @include flex(row);

    &__avatar {
      @include background;
      margin-right: 15px;

      &--circle {
        border-radius: 100px;
      }

      &--square {
        border-radius: 4px;
      }
    }

    &__content {
      flex: 1;

      &__rows,
      &__title {
        @include background;
        border-radius: 3px;
      }
    }
  }
}

/* #ifndef APP-NVUE */
.animate {
  animation: skeleton 1.8s ease infinite
}

@keyframes skeleton {
  0% {
    background-position: 100% 50%
  }

  100% {
    background-position: 0 50%
  }
}

/* #endif */
</style>
