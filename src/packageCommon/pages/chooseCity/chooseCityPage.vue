<template>
  <z-paging>
    <template #top>
      <ad-nav
        show-bac
        show-back
        title="区域"
      ></ad-nav>
      <view class="header-search">
        <ad-search
          v-model="searchText"
          placeholder="请输入城市名称"
          :show-action="false"
          height="70rpx"
          bg-color="#fff"
          @change="onChangeSearch"
        />
      </view>
    </template>
    <scroll-view
      v-if="searchText && searchText !== ''"
      class="search-list"
      :scroll-y="true"
    >
      <view
        v-for="(city) in data.searchCityList"
        :key="city.id"
        class="cell-item-box"
        @click="onCityClick(city)"
      >
        {{ city.n }}
      </view>
      <ad-empty
        v-if="data.searchCityList.length === 0"
        :option="{ mode: 'search' }"
      />
    </scroll-view>
    <view v-show="data.isPageInit">
      <ad-index-item>
        <view class="choose-city-title">
          <view>定位城市</view>
          <view class="u-flex u-flex-items-baseline">
            <view
              class="choose-city-title__btn"
              @click="onLocationCityClick"
            >{{ cityName || '定位中' }}</view>
            <uni-icons
              type="loop"
              size="30rpx"
              color="grey"
              @click="onLocationHandle"
            />
          </view>
        </view>
      </ad-index-item>
      <ad-index-list
        :index-list="data.indexList"
        active-color="#02AD95"
        :custom-nav-height="customNavHeight"
        :children-vdom="anchorRefs"
      >

        <ad-index-item
          v-for="(item) in data.indexList"
          :id="item"
          :key="item"
          ref="anchorRefs"
        >
          <ad-index-anchor
            :text="item"
            bg-color="#f7f7f9"
            color="black"
          />
          <view
            v-for="(city) in data.chooseCityList[item]"
            :key="city.id"
            class="cell-item-box"
            @click="onCityClick(city)"
          >
            {{ city.n }}
          </view>
        </ad-index-item>
      </ad-index-list>
    </view>
    <view
      v-show="!data.isPageInit"
      class="skeleton"
    >
      <ad-skeleton
        rows="16"
        loading
        rows-height="30"
      />
    </view>
  </z-paging>
</template>

<script setup>
import { computed, reactive, ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import uniTools from '@/utils/modules/uniTools';
import useLocation from '@/hooks/useLocation';
import { useAccountStore, useLocationStore } from '@/stores';

const locationStore = useLocationStore();
const accountStore = useAccountStore();
const location = useLocation();

const currentPage = computed(() => {
  const pages = getCurrentPages(); // 获取页面栈
  const currentPage = pages[pages.length - 1]; // 获取当前页面的实例对象
  let path = currentPage.route; // 获取当前页面的路径
  path = `/${path}`;
  return path;
});

const anchorRefs = ref([]);

// 城市
const cityName = computed(() => {
  const _cityName = locationStore.city;
  // if (_cityName && _cityName === '定位失败') {
  //   _cityName = undefined;
  // }
  return _cityName;
});

const data = reactive({
  indexList: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'Q', 'R', 'S', 'T', 'W', 'X', 'Y', 'Z'],
  isPageInit: false,
  inputString: '',
  chooseCityList: [],
  searchCityList: [],
  optionsList: []
});
const searchText = ref();
const customNavHeight = ref(uni.getSystemInfoSync().statusBarHeight + 44 + 60);
const locationInfo = computed(
  () => {
    return locationStore.locationInfo;
  }
);
/**
 * @description 初始化城市列表
 */
const init = async () => {
  const chooseCityList = locationStore.getChooseCityList;
  const chooseCityListCopy = {};
  // 优先加载部分数据 其余数据延时加载 优化切换页面的卡顿问题
  Object.keys(chooseCityList).forEach(key => {
    if (['A', 'B', 'C'].indexOf(key) !== -1) {
      data.chooseCityList[key] = chooseCityList[key];
    }
  });
  data.chooseCityList = chooseCityListCopy;
  // 其余数据延时加载
  setTimeout(() => {
    data.chooseCityList = chooseCityList;
  }, 500);
  data.isPageInit = true;

  // onLocationHandle();
};
/**
 * @description 根据点击城市信息进行切换
 */
const onCityClick = async (e) => {
  const item = e.n ? e : e.currentTarget.dataset.item;
  locationStore.setCurCity(item);

  locationStore.setCity(e.n);

  const backUrl = accountStore.backPagePath;
  console.log('chooseCityPage onCityClick backUrl', backUrl);
  if (!backUrl || backUrl === currentPage.value) {
    uni.reLaunch({ url: '/pages/home/homePage' });
    return;
  }

  const tabBarList = ['pages/wxHome/wxHomePage', 'pages/home/homePage', 'pages/my/myPage'];
  if (tabBarList.includes(backUrl)) {
    await uni.$mq.route({
      type: 'switchTab',
      url: backUrl
    });
  } else {
    uni.$mq.route({
      type: 'redirectTo',
      url: backUrl
    });
  }
};
/**
 * @description 根据定位获取的城市信息进行切换
 */
const onLocationCityClick = () => {
  const blacklist = ['定位失败', '定位中'];
  if (!cityName.value || blacklist.includes(cityName.value)) {
    uniTools.showToast('定位失败,请手动选择城市');
    return;
  }
  uni.navigateBack();
};
/**
 * @description 搜索框发生变化进行搜索查询
 * @param {String} value 输入的信息
 */
const onChangeSearch = async (value) => {
  searchText.value = value;
  if (value && value !== data.inputString) {
    data.searchCityList = await locationStore.queryCity(value);
  }
};

const onLocationHandle = () => {
  locationStore.setCity('定位中');
  location.onLocation(false);
};
onLoad(() => {
  init();
});
</script>

<style lang="scss">
.header-search {
  padding: 20rpx 30rpx;
}
.choose-city-title {
  padding: 20rpx 30rpx;
  &__btn {
    display: inline-block;
    margin-top: 30rpx;
    min-width: 186rpx;
    height: 50rpx;
    line-height: 50rpx;
    text-align: center;
    margin-right: 20rpx;
    padding: 0 10rpx;
    font-size: 24rpx;
    color: $uni-color-primary;
    background: white;
    border: 1px solid $uni-color-primary;
    border-radius: 10rpx;
  }
}
.cell-item-box {
  display: flex;
  flex-wrap: wrap;
  padding: 20rpx 30rpx;
  background-color: white;
  border-bottom: solid 1px $uni-bg-color;
  color: $uni-text-color-placeholder;
  > view:first-child {
    width: 100%;
  }
}
.skeleton {
  padding: 30rpx;
}
.search-list {
  position: fixed;
  z-index: 99;
  width: 100%;
  height: calc(100vh - 96rpx);
  background: #f4f4f4;
  .cell-item-box {
    background: #ffffff;
  }
}
::v-deep {
  .u-index-anchor {
    border: 0;
  }
}
</style>
