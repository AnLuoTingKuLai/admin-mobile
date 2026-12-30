<!--
  首页影票卡片列表：接收 getList 返回的数据，按圆角卡片上下排列。
-->
<template>
  <!-- 列表容器：卡片左右留白，卡片之间保留上下间距 -->
  <view class="ticketCardList">
    <view
      v-for="ticketItem in list"
      :key="ticketItem.id"
      class="ticketCardList__item"
    >
      <ad-card>
        <!-- 卡片内容：左侧海报，右侧四行影票信息 -->
        <view class="ticketCardList__card">
          <!-- 影票海报 -->
          <image
            class="ticketCardList__poster"
            :src="ticketItem.ticketImage"
            mode="aspectFit"
          />

          <!-- 右侧信息：影片名称、场次时间、价格、影院地址 -->
          <view class="ticketCardList__info">
            <!-- 影片名称 -->
            <view class="ticketCardList__movieName">{{ ticketItem.movieName }}</view>

            <!-- 影票时间 -->
            <view class="ticketCardList__meta">{{ ticketItem.ticketTime }}</view>

            <!-- 影票价格 -->
            <view class="ticketCardList__price">¥{{ ticketItem.ticketPrice }}</view>

            <!-- 影院地址 -->
            <view class="ticketCardList__address">{{ ticketItem.cinemaAddress }}</view>
          </view>
        </view>
      </ad-card>
    </view>
  </view>
</template>

<script setup lang="ts">
/**
 * 首页影票卡片列表。
 * 对外只接收 list，不在组件内请求接口。
 */
import type { TicketItem } from '@/api/types/ticketApi';

// ====== Props / Emits ======

defineProps<{
  // 当前页影票数据，由首页分页结果传入
  list: TicketItem[];
}>();
</script>

<style scoped lang="scss">
@use "@/assets/theme/index.scss" as theme;

.ticketCardList {
  padding: 16rpx 28rpx 24rpx;

  .ticketCardList__item {
    :deep(.cardContainert) {
      border: 2rpx solid #d9d9d9;
    }

    & + .ticketCardList__item {
      margin-top: 24rpx;
    }
  }

  .ticketCardList__card {
    display: flex;
    align-items: stretch;
  }

  .ticketCardList__poster {
    flex-shrink: 0;
    width: 160rpx;
    height: 220rpx;
    border-radius: 12rpx;
    border: 2rpx solid #ececec;
    background-color: #fff;
  }

  .ticketCardList__info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    margin-left: 24rpx;
    padding: 4rpx 0;
  }

  .ticketCardList__movieName {
    font-size: 30rpx;
    font-weight: 600;
    color: theme.$theme-title-color;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .ticketCardList__meta {
    font-size: 24rpx;
    color: theme.$theme-text2-color;
  }

  .ticketCardList__price {
    font-size: 30rpx;
    font-weight: 600;
    color: theme.$theme-text5-color;
  }

  .ticketCardList__address {
    font-size: 24rpx;
    color: theme.$theme-text-color;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>
