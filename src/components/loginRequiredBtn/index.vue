<template>
  <view
    class="loginRequiredBtn"
    :class="[{'notLogin':!userIsLogin}]"
    @click.stop="onClickHandle"
  >
    <template v-if="userIsLogin">
      <slot></slot>
    </template>

    <template v-else>
      <!-- #ifdef MP-WEIXIN -->
      <button
        :disabled="disabled"
        class="loginRequiredBtn_wxLogin"
        hover-class="none"
        open-type="getPhoneNumber"
        @getphonenumber="onWxLoginFnHandle"
      >
        <slot name="weixin">
          <slot></slot>
        </slot>
      </button>
      <!-- #endif -->

      <!-- H5 / APP 显示按钮 -->
      <!-- #ifndef MP-WEIXIN -->
      <view
        class="loginRequiredBtn__login"
        @click="onH5LoginFnHandle"
      >
        <slot name="h5">
          <slot></slot>
        </slot>
      </view>
    <!-- #endif -->
    </template>
  </view>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app';
import { useLogin } from '@/hooks/useLogin';
import { useAccountStore } from '@/stores';
const accountStore = useAccountStore();

export interface Props {
  goPagePath?:string,
  autoLogin?: boolean,
  disabled?:boolean

}
const props = withDefaults(defineProps<Props>(), {
  goPagePath: '',
  autoLogin: false,
  disabled: false
});
const emit = defineEmits(['loginSuccess']);

const { userIsLogin, onLoginFn, onWxLoginFn, onWxAutoLoginHandle } = useLogin();

const onWxLoginFnHandle = async (e) => {
  const reqData = await onWxLoginFn(e);
  emit('loginSuccess', reqData);
};

const onH5LoginFnHandle = async () => {
  if (props.disabled) {
    return;
  }
  const pagePath = props.goPagePath;
  const reqData = await onLoginFn({ pagePath });
  emit('loginSuccess', reqData);
};

const onClickHandle = () => { };

onLoad(async (options) => {
  // 没有登录
  if (!userIsLogin.value) {
    console.log('没有登录');
  }
  // 微信小程序平台专属逻辑
  // #ifdef MP-WEIXIN
  const _token = accountStore.token;
  if (props.autoLogin && !_token) {
    await onWxAutoLoginHandle();
  }
  // #endif
});
</script>

<style scoped lang="scss">
@use "@/assets/theme/index.scss" as theme;
.loginRequiredBtn {
  flex: 1;
  &.notLogin {
    // pointer-events:none
  }
  .loginRequiredBtn_wxLogin {
      margin: 0;
      padding:0;
      border: 0;
      line-height: inherit;
      background: transparent;
      &:after {
        margin: 0;
        padding:0;
        border: 0;
      }
  }
  .loginRequiredBtn__login {
  }
}

</style>
