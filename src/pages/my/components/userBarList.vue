<template>
  <template
    v-for="(barItem,barIndex) in barDataList"
    :key="barIndex"
  >
    <view
      class="userBarList"
      @click="onBarItemClick(barItem)"
    >
      <!-- // 要是需要登录 -->
      <LoginRequiredBtn v-if="!accountStore.token">
        <ad-card
          not-card-main-padding
        >
          <view class="userBarList__bar">

            <!-- //  原始内容 -->
            <view class="userBarList__bar__content">
              <image
                class="userBarList__bar__content__icon"
                :src="barItem.icon"
              ></image>
              <text class="userBarList__bar__content__text">{{ barItem.text }}</text>
            </view>
            <view class="userBarList__bar__extend">
              <text class="custom-icon custom-icon-SVg-17"></text>
            </view>
          </view>
        </ad-card>
      </LoginRequiredBtn>
      <template v-else>
        <!-- // 不需要登录 -->
        <ad-card not-card-main-padding>
          <view class="userBarList__bar">

            <!-- //  原始内容 -->
            <view class="userBarList__bar__content">
              <image
                class="userBarList__bar__content__icon"
                :src="barItem.icon"
              ></image>
              <text class="userBarList__bar__content__text">{{ barItem.text }}</text>
            </view>
            <view class="userBarList__bar__extend">
              <text class="custom-icon custom-icon-SVg-17"></text>
            </view>
          </view>
        </ad-card>
      </template>
    </view>
  </template>
</template>

<script setup lang="ts">
import { ref, type Ref, computed } from 'vue';
import { type MyPageBarItem } from './userBarList';
import { useAccountStore } from '@/stores';
import orderSvg from '@/assets/iconfont/svg/custom-icon-order.svg';
import configSvg from '@/assets/iconfont/svg/custom-icon-config.svg';
import LoginRequiredBtn from '@/components/loginRequiredBtn/index.vue';

const accountStore = useAccountStore();

// 用户基础信息
const accountInfo = computed(() => {
  return accountStore.accountInfo;
});

// 菜单权限池
const userpPrmissions = computed(() => {
  const keys = [];
  if (accountInfo.value.id) {
    keys.push('1');
  }
  return keys;
});

// 原始菜单列表
const barConfigDataList:Ref<MyPageBarItem[]> = ref([]);

// 过滤去拿线后展示的菜单
const barDataList = computed(() => {
  const list = barConfigDataList.value.filter(barItem => {
    if (!barItem.keys || barItem?.keys.length < 1) {
      return true;
    }
    const isShow = userpPrmissions.value.some(item => barItem.keys.includes(item));
    return isShow;
  });
  return list;
});

// 点击后事件
const onBarItemClick = (barItem:MyPageBarItem) => {
  if (barItem.isLogin && !accountStore.token) {
    return;
  }
  uni.$mq.route({
    url: barItem.path,
    type: 'navigateTo'
  });
};

</script>

<style scoped lang="scss">
@use "@/assets/theme/index.scss" as theme;
 .userBarList {
    & + .userBarList {
      margin-top: 20rpx;
    }
    .userBarList__bar {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-around;
      padding: 30rpx;
      .userBarList__bar__content {
        display: flex;
        align-items: center;
        flex: 1;
        .userBarList__bar__content__icon {
          width: 34rpx;
          height: 34rpx ;
        }
        .userBarList__bar__content__text {
          margin-left: 26rpx;
          font-weight: bold;
          font-size: 28rpx;
          color: theme.$theme-text6-color;
        }
      }
      .userBarList__bar__extend {
        transform: rotate(-90deg);
        .custom-icon {
          font-size: 10rpx;
        }
      }
    }
  }
</style>
