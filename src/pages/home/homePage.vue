<template>
  <z-paging
    ref="pagingRef"
    v-model="pageDataList"
    :default-page-size="queryPageSize"
    :auto="false"
    @query="onQueryDataList"
  >
    <template #top>
      <CityAndSearch
        :placeholder="'搜索影院'"
        @search="onSearch"
      />
    </template>
    <template #empty>
      <ad-empty-icon
        icon="custom-icon-shiliangzhinengduixiang2-10"
        :icon-size="['300rpx']"
        :text-color="'#000'"
        text="暂无数据"
      ></ad-empty-icon>
      <view></view>
    </template>

    <!-- 影票卡片列表：展示 getList 返回的当前页数据 -->
    <view class="homePage">
      <TicketCardList :list="pageDataList" />
    </view>
    <template #bottom>
      <ad-tabbar />
    </template>
    <!-- // 预加载文件 -->
    <PreloadFile :list="preloadFileList"></PreloadFile>
  </z-paging>
</template>

<script setup lang="ts">
import { computed, ref, type Ref, watch } from 'vue';
import { onLoad, onHide, onShow } from '@dcloudio/uni-app';
import { useAccountStore, useLocationStore } from '@/stores';

import { useDebounce } from '@/hooks/useDebounce';

import PreloadFile from '@/components/preloadFile/index.vue';
import { type preloadFileItem } from '@/components/preloadFile/index';

import CityAndSearch from '@/components/cityAndSearch/cityAndSearch.vue';
import ticketApi from '@/api/modules/ticketApi';
import type { TicketItem } from '@/api/types/ticketApi';
import TicketCardList from './components/ticketCardList.vue';

// eslint-disable-next-line no-undef
const pagingRef = ref<ZPagingRef>();

const accountStore = useAccountStore();
const locationStore = useLocationStore();

const isNullData = ref(false);

const pageIsInit = ref(false);
// 城市
const cityName = computed(() => {
  let _cityName = locationStore.city;
  if (_cityName && _cityName === '定位失败') {
    _cityName = undefined;
  }
  return _cityName;
});
// 搜索
const searchText = ref('');
// 页面数据：z-paging 绑定的当前影票列表
const pageDataList:Ref<TicketItem[]> = ref([]);
// 默认分页
const queryPageSize = ref(10);

// 需要预加载的列表
const preloadFileList:Ref<preloadFileItem[]> = ref([]);

// 刷新页面数据
const reloadPageRaw = () => {
  pageDataList.value = [];
  pagingRef?.value?.reload();
};

let reloadPage = () => {};

const init = async () => {
  reloadPage = useDebounce(reloadPageRaw, 300);
  reloadPage();
};

// 进行了搜索
const onSearch = (val: string) => {
  searchText.value = val;
  reloadPage();
};

/**
 * @description 分页加载数据
 * @param {Number} page
 */
// 请求接口数据
const onQueryDataList = async (page: number, pageSize: number):Promise<TicketItem[]> => {
  console.log('触发了数据刷新====');
  uni.showLoading({ title: '加载中...', mask: true });

  try {
    // 首页列表走 getList，当前返回本地 mock
    const ticketListResult = await ticketApi.getList({
      page,
      pageSize,
      keyword: searchText.value
    });
    const ticketList = ticketListResult.list || [];
    pagingRef?.value?.complete(ticketList);
    return ticketList;
  } catch (error) {
    pagingRef?.value?.complete([]);
    return [];
  } finally {
    uni.hideLoading();
    // 列表请求结束后再允许展示空态，避免闪一下空图
    isNullData.value = true;
  }
};

onShow(() => {
  init();
});

onHide(() => {
  reloadPage = () => {};
});
</script>

<style scoped lang="scss">
@use "@/assets/theme/index.scss";
@use "@/assets/theme/index.scss" as theme;
$bg-color: theme.$theme-bg3-color;
$homePage-containerPadding:16rpx 28rpx;

.homePageSearchBar {
  margin-top: 20rpx;
  padding: $homePage-containerPadding;
  z-index: 2;
}
.homePage {
  .homePage-main {
    padding: $homePage-containerPadding;

    .homePage-main-card {
      & + .homePage-main-card {
        margin-top: 20rpx;
      }
      .cardContainert__head__title {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }
  }
}

</style>
