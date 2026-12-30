<template>
  <!-- 居中弹窗容器：基于 uni-popup，由 modelValue 控制显隐 -->
  <view
    class="mqDialog"
  >
    <uni-popup
      ref="popupRef"
      type="center"
      :mask-click="false"
    >
      <!-- 仅打开时渲染内容，避免未展示时插槽提前挂载 -->
      <view
        v-if="modelValue"
        class="mqDialog__dialog"
      >
        <!-- 标题插槽 -->
        <view class="mqDialog__dialog__title">
          <slot name="title"></slot>
        </view>
        <!-- 主体默认插槽 -->
        <view class="mqDialog__dialog__main">
          <slot></slot>
        </view>
        <!-- 底部操作区：footerTopBorder 控制顶部分割线 -->
        <view
          class="mqDialog__dialog__footer"
          :class="[{'showTopborder': footerTopBorder}]"
        >
          <slot name="footer"></slot>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script setup lang="ts">
/**
 * 居中确认弹窗容器。
 * 对外：v-model / modelValue、footerTopBorder；插槽 title、默认、footer；事件 onCofirm、onCancel。
 * 当前登录协议确认弹窗使用本组件。点击遮罩不会关闭。
 */
import { ref, type Ref, watch } from 'vue';

// ====== 类型定义 ======

export interface Props {
  modelValue: boolean
  footerTopBorder: boolean
}

// ====== Props / Emits ======

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  footerTopBorder: false
});
const emit = defineEmits(['update:modelValue', 'onCofirm', 'onCancel']);

// ====== 状态 ======

// uni-popup 实例，用于 open / close
const popupRef = ref('popupRef');

// ====== 生命周期 / 监听 ======

// 跟随 v-model 打开或关闭底层 popup
watch(
  () => props.modelValue,
  (val) => {
    if (val) {
      if (popupRef?.value && typeof popupRef?.value !== 'string') {
        popupRef?.value?.open();
      }
    } else {
      if (popupRef?.value && typeof popupRef?.value !== 'string') {
        popupRef?.value?.close();
      }
    }
  },
  { immediate: true }
);

// ====== 事件处理 ======

const open = () => {
  // 通过组件定义的ref调用uni-popup方法 ,如果传入参数 ，type 属性将失效 ，仅支持 ['top','left','bottom','right','center']
  popupRef.value.open();
};

const onClose = async () => {
  emit('update:modelValue', false);
  popupRef.value.close();
};

// 确认
const onCofirmHandle = async (form) => {
  emit('onCofirm');
  onClose();
};
// 取消
const onCancelHandle = async (form) => {
  emit('onCancel');
  onClose();
};

</script>

<style scoped lang="scss">
@use "@/assets/theme/index.scss";
@use "@/assets/theme/index.scss" as theme;
.mqDialog__dialog {
  padding: 40rpx 20rpx 0 20rpx;
  background: #FFFFFF;
  border-radius: 24rpx;
  overflow: hidden;
  width: 590rpx;
  max-width: 80vw;
  .mqDialog__dialog__title {
    text-align: center;
    font-weight: bold;
    font-size: 34rpx;
    color: theme.$theme-text3-color;

  }
  .mqDialog__dialog__main {
    margin-top: 30rpx;
    padding: 0 20rpx;
  }
  .mqDialog__dialog__footer {
    margin-top: 30rpx;
    border-top: 1px solid transparent;
    flex: 1;
    padding-bottom: 30rpx;
    &.showTopborder {
      border-top-color: #ddd;
      padding-bottom: 0;
    }
    .mqDialog__dialog__footer__btn {
      flex: 1;
      text-align: center;
       & + .mqDialog__dialog__footer__btn {
        border-left: 1px solid #ddd;
      }
      border-radius: 0;
      &.mq-custom-button {
        background-color: transparent;
      }
      &.cancelBtn{
        color: theme.$theme-text3-color;

      }
      &.cofirmBtn{
        color: #02B596;
      }
    }
  }
}

</style>
