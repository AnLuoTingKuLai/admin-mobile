<template>
  <!-- 获取验证码按钮：倒计时中展示剩余秒数并禁用点击 -->
  <view
    class="mq-custom-button btnStyle6 bigBtn mq-classics-btn"
    :class="[{disabled:finalDisabled }]"
    @click="onGetCheckCodeClick"
  > {{ currentSec >= props.totalSec ? '获取验证码' : `${currentSec}s后重试` }}</view>
</template>

<script lang="ts" setup>
/**
 * 登录页获取短信验证码按钮。
 * 对外：disabled、totalSec；事件 getCheckCode；暴露 didGetCheckCode 供父组件在发送成功后启动倒计时。
 * 约束：父组件负责真正发短信，本组件只处理点击和倒计时展示。
 */
import { ref, computed } from 'vue';

// ====== 类型定义 ======

interface Props {
  disabled?: boolean;
  totalSec?: number;
}

// ====== Props / Emits ======

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  totalSec: 60
});

const emits = defineEmits(['getCheckCode']);

// ====== 状态 ======

// 当前剩余秒数，等于 totalSec 表示可再次获取
const currentSec = ref(props.totalSec);
// 倒计时定时器，结束后清空
const countDownInterval = ref();

// 按钮禁用：外部 disabled，或倒计时尚未结束
const finalDisabled = computed(() => {
  return props.disabled || currentSec.value < props.totalSec;
});

// ====== 事件处理 ======

// 点击获取验证码：禁用时直接返回，否则通知父组件发短信
const onGetCheckCodeClick = () => {
  if (finalDisabled.value) {
    return;
  }
  emits('getCheckCode');
};

/**
 * 短信发送成功后由父组件调用，启动倒计时。
 * 无参数。副作用：每秒递减 currentSec，到 0 后恢复可点击。
 */
const didGetCheckCode = () => {
  if (currentSec.value >= props.totalSec) {
    currentSec.value -= 1;
    countDownInterval.value = setInterval(() => {
      currentSec.value -= 1;
      if (currentSec.value <= 0) {
        clearInterval(countDownInterval.value);
        countDownInterval.value = null;
        currentSec.value = props.totalSec;
      }
    }, 1000);
  }
};

defineExpose({ didGetCheckCode });
</script>

<style scoped lang="scss">

</style>
