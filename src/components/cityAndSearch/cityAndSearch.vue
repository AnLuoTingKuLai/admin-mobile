<template>
  <view class="home__nav">
    <ad-nav
      :nav-bar-title-color="navBarTitleColor"
      :show-back="showBack"
      show-bac
      :ad-nav-bg-image-src="adNavBgImageSrc"
    >
      <template #left>
        <view
          class="city-container"
          :style="[{color:cityColor}]"
          @click="onGoChooseCityPage"
        >
          <text class="custom-icon custom-icon-shiliangzhinengduixiang2-02"></text>
          <text>{{ cityName }}</text>
          <text class="city-container__icon custom-icon custom-icon-SVg-17"></text>
        </view>
      </template>
      <template #center>
        <view
          class="home__nav__center"
          :class="[{'pr-weixin':isMpWeixin}]"
        >
          <uni-search-bar
            :text-color="searchTextColor"
            :placeholder="placeholder"
            :radius="100"
            cancel-button="none"
            @clear="onSearchClear"
            @confirm="onSearchConfirm"
          />
        </view>
      </template>
    </ad-nav>
  </view>
</template>

<script lang="ts" setup>

import { computed } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { getLocation } from '@/utils/modules/map';
import { useAccountStore, useLocationStore } from '@/stores';

const accountStore = useAccountStore();
const locationStore = useLocationStore();

const isMpWeixin = process.env.UNI_PLATFORM === 'mp-weixin';

interface Props {
  cityColor?: string;
  adNavBgImageSrc?: string;
  placeholder?: string;
  searchTextColor?: string;
  showBack?:boolean,
  navBarTitleColor?: string;
}
const props = withDefaults(defineProps<Props>(), {
  cityColor: '#000',
  placeholder: '搜索',
  adNavBgImageSrc: '',
  searchTextColor: '#000',
  showBack: false,
  navBarTitleColor: '#000'
});

const emits = defineEmits(['search', 'onCityNameChange']);

// 城市
const cityName = computed(() => {
  const _cityName = locationStore.city;
  // if (_cityName && _cityName === '定位失败') {
  //   _cityName = undefined;
  // }
  return _cityName;
});

const init = async () => {
  const blacklist = ['定位失败', '定位中'];
  if (!cityName.value || blacklist.includes(cityName.value)) {
    // 定位失败时留在当前页，避免每次进入首页都自动跳到选城市页
    const res = await getLocation();
    console.log('cityAndSearch init 定位', res);
  }
};

const onSearchConfirm = (e: any) => {
  emits('search', e.value);
};
const onSearchClear = () => {
  emits('search', '');
};

const onGoChooseCityPage = () => {
  accountStore.setBackPagePath();
  uni.$mq.route('/packageCommon/pages/chooseCity/chooseCityPage');
};

onShow(() => {
  init();
});

</script>

<style scoped lang="scss">
:deep(.uni-searchbar__box) {
  height: 64rpx !important;
}
:deep(.uni-searchbar__box-search-input), :deep(.uni-searchbar__text-placeholder){
  font-size: 26rpx !important;
  margin-left: 0px;
}

.home__nav {
  .home__nav__center {
    width: 100%;
    &.pr-weixin {
      padding-right: 170rpx;
    }
  }
  .city-container {
    color: #000000;
    font-size: 28rpx;
    display: flex;
    align-items: center;
    font-family: 500;
    .city-container__icon {
      margin-left: 10rpx;
      font-size: 10rpx;
    }
  }
}

</style>
