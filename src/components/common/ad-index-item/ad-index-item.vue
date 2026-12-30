<template>
  <!-- 索引分组容器：id 需与右侧字母对应，供 ad-index-list 的 scroll-into-view 定位 -->
  <view
    :id="`u-index-item-${props.id}`"
    class="u-index-item"
    :class="[`u-index-item-${props.id}`]"
  >
    <slot />
  </view>
</template>

<script setup lang="ts">
/**
 * 字母索引列表中的单个分组。
 * 对外：id（通常为字母）；暴露 getIndexItemRect 供父列表在微信小程序中计算滚动位置。
 * 需放在 ad-index-list 内部，并与 ad-index-anchor 搭配。
 */
import { ref, getCurrentInstance, onMounted } from 'vue';

// ====== 状态 ======

const top = ref(0);
const height = ref(0);
const anchor = ref();
const app = getCurrentInstance();

// ====== Props / Emits ======

const props: any = defineProps({
  // 分组标识，城市列表里对应字母
  id: {
    type: [Number, String],
    default: 0
  }
});

// ====== 数据加载 ======

const init = () => {
  setTimeout(() => {
    getIndexItemRect().then((size: any) => {
      // 由于对象的引用特性，此处会同时生效到父组件的children数组的本实例的top属性中，供父组件判断读取
      top.value = Math.ceil(size.top);
      height.value = Math.ceil(size.height);
    });
  });
};

/**
 * 读取当前分组节点的位置信息。
 * 无参数。返回 Promise，resolve 节点尺寸；微信小程序索引滚动依赖该方法。
 */
const getIndexItemRect = () => {
  return new Promise(resolve => {
    uni.$mq.getRect('.u-index-item', app && app.proxy).then(size => {
      resolve(size);
    });
  });
};
defineExpose({
  getIndexItemRect
});

// ====== 生命周期 / 监听 ======

onMounted(() => {
  anchor.value = {};
  init();
});
</script>

<style scoped lang="scss">

</style>
