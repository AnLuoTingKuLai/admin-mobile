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
        title="我的"
      ></ad-nav>
    </template>
    <view class="myPage">
      <!-- 头像 -->
      <view class="myPage__head">
        <!-- 默认头像：原图是横图，aspectFill 等比裁切铺满圆框，避免被拉扁 -->
        <image
          class="myPage__head__image"
          :src="userAvatarDefault"
          mode="aspectFill"
        ></image>

        <LoginRequiredBtn
          auto-login
        >
          <view
            class="myPage__head__loginBtn"
          >
            {{ accountStore.accountInfo.mobile }}
          </view>
          <template #weixin>
            <button
              class="myPage__head__loginBtn"
              hover-class="none"
              open-type="getPhoneNumber"
              @getphonenumber="onWxLoginFnHandle"
            >
              立即登录
            </button>
          </template>
          <template #h5>
            <view
              class="myPage__head__loginBtn"
              @click="onLoginFn"
            >
              立即登录
            </view>
          </template>
        </LoginRequiredBtn>

      </view>
      <!-- // 工具菜单 -->
      <view class="myPage__main">
        <UserBarList />
      </view>
    </view>
    <template #bottom>
      <tabbar />
    </template>
  </z-paging>
</template>

<script setup lang="ts">
import { onShow } from '@dcloudio/uni-app';
import commonUtils from '@/utils/modules/commonUtils';
import { useLogin } from '@/hooks/useLogin';
import { useAccountStore } from '@/stores';

import UserBarList from './components/userBarList.vue';
import Tabbar from '@/components/common/ad-tabbar/ad-tabbar.vue';
import LoginRequiredBtn from '@/components/loginRequiredBtn/index.vue';

const accountStore = useAccountStore();
const { onLoginFn, onWxLoginFn, getUserInfo } = useLogin();
const userAvatarDefault = commonUtils.concatWebPic('/common/userAvatarDefault.png');

const onWxLoginFnHandle = async (e) => {
  const reqData = await onWxLoginFn(e);
  window.location.reload();
};

onShow(async (options) => {
  // LoginRequiredBtn 的show 里面有静默登录
  if (accountStore.token) {
    getUserInfo();
    console.log('没有登录');
  }
});
</script>

<style scoped lang="scss">
@use "@/assets/theme/index.scss" as theme;
.myPage {
  $containerPadding:16rpx 28rpx;
 .myPage__head {
  display: flex;
  align-items: center;
  padding: 100rpx 16rpx  30rpx 16rpx;
  .myPage__head__image{
    width: 150rpx;
    height: 150rpx;
    flex-shrink: 0;
    border-radius: 50%;
    border: 4px solid #FFFFFF;
    box-sizing: border-box;
    overflow: hidden;
  }
  .myPage__head__loginBtn {
      margin: 0;
      font-weight: 800;
      font-size: 34rpx;
      color: theme.$theme-text6-color;
      padding: 22rpx !important;
      line-height: inherit;
      background: transparent;
      border: 0;
      &:after {
        border: 0;
      }
    }
 }
 .myPage__main {
  padding: $containerPadding;

 }

}

</style>
