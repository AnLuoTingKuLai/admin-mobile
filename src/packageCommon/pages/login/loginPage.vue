<template>
  <z-paging
    ref="pagingRef"
    :auto="false"
    :refresher-enabled="false"
    :loading-more-enabled="false"
  >
    <template #top>
      <ad-nav
        show-bac
        show-back
        title="登录"
      ></ad-nav>
    </template>

    <view class="login">
      <view class="login__head">
        <view class="login__head__title">用户登录</view>
        <view class="login__head__tip">请使用手机号进行登录</view>
      </view>
      <view class="login-form">
        <view class="form-item">
          <text class="icon custom-icon custom-icon-shouji"></text>
          <input
            v-model="form.mobile"
            class="input"
            type="text"
            placeholder="请输入手机号"
            :maxlength="11"
          >
        </view>
        <view class="form-item">
          <text class="icon custom-icon custom-icon-yanzhengma"></text>
          <input
            v-model="form.code"
            :maxlength="6"
            class="input"
            type="number"
            placeholder="请输入验证码"
          >
          <ad-get-checkcode
            ref="getCheckCodeRef"
            :disabled="!form.mobile"
            @get-check-code="onGetCheckCode"
          />
        </view>
      </view>
      <view class="controls">
        <view
          class="mq-custom-button btnStyle5 maxBigBtn"
          :class="[{disabled:logigBtnIsDisabled }]"
          big
          @click="onLoginClick"
        >登录</view>
      </view>
    </view>

    <template #bottom>
      <view class="loginFooter">
        <radio-group @change="radioChange">
          <radio
            value="1"
            :checked="form.isAgree === '1'"
          />
        </radio-group>

        <text>我已阅读并且同意</text>
        <text
          class="highlightText text4-color"
          @click="goAgreementPage({type:'user'})"
        >{{ ' 《用户服务协议》 ' }}</text>
        <text>和</text>
        <text
          class="highlightText text4-color"
          @click="goAgreementPage({type:'privacy'})"
        >{{ ' 《隐私协议》 ' }}</text>
      </view>
    </template>
  </z-paging>
  <AgreementDialog
    v-model="isShowAgreementDialog"
    @on-cofirm="onCofirmAgreement"
  ></AgreementDialog>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { useLogin } from '@/hooks/useLogin';
import commonApi from '@/api/modules/commonApi';
import type { LoginParams } from '@/api/types/commonApi';
import { useDebounce } from '@/hooks/useDebounce';
import AgreementDialog from '@/packageCommon/pages/agreementPage/agreementDialog.vue';

const { phoneLoginHandle } = useLogin();

const loginReqState = ref(false);
const form = ref({
  mobile: '',
  code: '',
  isAgree: ''
});
const isShowAgreementDialog = ref(false);

onLoad(() => {
  const cachedAccount = uni.getStorageSync('customer_account');
  if (cachedAccount) {
    form.value.mobile = cachedAccount;
  }
});

const getCheckCodeRef = ref();

const checkLoginState = computed(() => {
  return form.value.mobile.length && form.value.code.length;
});
const logigBtnIsDisabled = computed(() => {
  return loginReqState.value || !checkLoginState.value;
});

// 点击了获取验证码
const onGetCheckCode = useDebounce(() => {
  if (!form.value.mobile) {
    uni.$mq.showToast('请输入手机号');
    return;
  }
  commonApi.getSMSCode(form.value.mobile).then(() => {
    uni.$mq.showToast('验证码已发送');
    getCheckCodeRef.value?.didGetCheckCode();
  });
});

// 验证登录
const checkLogin = () => {
  if (!form.value.mobile) {
    uni.$mq.showToast('请输入手机号');
    return;
  }
  if (!form.value.code) {
    uni.$mq.showToast('请输入验证码');
    return;
  }
  return true;
};

const onCofirmAgreement = () => {
  isShowAgreementDialog.value = false;
  form.value.isAgree = '1';
  onLoginClick();
};

const goAgreementPage = ({ type }) => {
  uni.$mq.route(`/packageCommon/pages/agreementPage/index?type=${type}`);
};

const radioChange = (val) => {
  form.value.isAgree = val.detail.value;
};
// 点击了登录
const onLoginClick = async () => {
  if (!checkLoginState.value) {
    return;
  }
  if (!(form.value.isAgree === '1')) {
    isShowAgreementDialog.value = true;
    return;
  }
  loginReqState.value = true;
  const params = {
    mobile: form.value.mobile,
    code: form.value.code,
    device: 'wap',
    loginType: 1
  } as LoginParams;
  try {
    await phoneLoginHandle(params);
  } catch (err) {}
  loginReqState.value = false;
};
</script>

<style scoped lang="scss">
@use "@/assets/theme/index.scss";
@use "@/assets/theme/index.scss" as theme;
  .login {
    display: flex;
    flex-direction: column;
    padding: 120rpx 20rpx 50rpx;
    .login__head {
      padding: 0 20rpx;
      .login__head__title {
       font-weight: bold;
        font-size: 60rpx;
        color: #000000;
        line-height: 113rpx;
      }
      .login__head__tip {
        font-weight: 500;
        font-size: 22rpx;
        color: #626262;
        line-height: 70rpx;
      }
    }

    .login-form {
      margin-top: 30rpx;
      width: 100%;

      .form-item {
        display: flex;
        align-items: center;
        height: 100rpx;
        background-color: white;
        padding: 0rpx 30rpx;
        border-radius: 100px;
        margin-top: 30rpx;
        .icon {
          font-size: 38rpx;
          color: #000000;

        }
        .input {
          font-size: 28rpx;
          margin-left: 20rpx;
          flex: 1;
        }
      }
    }
    .controls {
      margin-top: 100rpx;
    }
  }
  .loginFooter {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    padding: 20rpx;
    font-weight: 500;
    font-size: 20rpx;
    color: theme.$theme-text3-color;
    .highlightText {
      margin: 0 10rpx;
    }
  }
</style>
