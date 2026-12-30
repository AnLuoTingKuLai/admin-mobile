<template>
  <ad-dialog-container
    v-model="isShowDialog"
    footer-top-border
    @on-cofirm="onCofirmHandle"
    @on-close="onCancelHandle"
  >
    <template #title>阅读并同意以下协议</template>
    <view class="agreementDialog">
      为了保证您的个人信息安全，使用登录功能需阅读并同意
      <text
        class="highlightText text4-color"
        @click="goAgreementPage({type:'user'})"
      >{{ '《用户服务协议》' }}</text>
      <text>和</text>
      <text
        class="highlightText text4-color"
        @click="goAgreementPage({type:'privacy'})"
      >{{ ' 《隐私协议》' }}</text>
    </view>
    <template #footer>
      <view class="agreementDialog__footer">
        <slot name="footer">
          <view
            class="agreementDialog__footer__btn mq-custom-button  maxBigBtn cancelBtn"
            @click="onCancelHandle"
          >取消</view>
          <view
            class="agreementDialog__footer__btn mq-custom-button  maxBigBtn cofirmBtn"
            @click="onCofirmHandle"
          >确认</view>
        </slot>
      </view>
    </template>
  </ad-dialog-container>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

const emit = defineEmits(['update:modelValue', 'onCofirm', 'onCancel']);

export interface Props {
  modelValue: boolean,
}
const props = withDefaults(defineProps<Props>(), {
  modelValue: false
});

// 内部状态代理 modelValue
const isShowDialog = ref(false);

watch(
  () => props.modelValue,
  (val) => {
    isShowDialog.value = val;
  },
  { immediate: true }
);

watch(isShowDialog, (val) => {
  if (!val) {
    emit('update:modelValue', false);
  }
});

// 确认
const onCofirmHandle = () => {
  emit('onCofirm');
  isShowDialog.value = false;
};

const goAgreementPage = ({ type }) => {
  uni.$mq.route(`/packageCommon/pages/agreementPage/index?type=${type}`);
};

// 取消
const onCancelHandle = () => {
  emit('onCancel');
  isShowDialog.value = false;
};
</script>

<style scoped lang="scss">
@use "@/assets/theme/index.scss";
@use "@/assets/theme/index.scss" as theme;
.agreementDialog {
  font-weight: 500;
  font-size: 28rpx;
  color: theme.$theme-text3-color;
  line-height: 45rpx;
  .highlightText {
    margin: 0 10rpx;
  }
}
 .agreementDialog__footer {
    display: flex;
    flex: 1;
    .agreementDialog__footer__btn {
      flex: 1;
      text-align: center;
       & + .agreementDialog__footer__btn {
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

</style>
