import { defineStore } from 'pinia';
import type { CityInfo, LocationState } from '../types/locationStore';
import { DEFAULT_CITY } from '@/config';
import commonUtil from '@/utils/modules/commonUtils';
import cityList from '@/config/cityList';

const locationStore = defineStore('location', {
  state: (): LocationState => ({
    curCity: DEFAULT_CITY,
    city: undefined,
    chooseCityList: uni.getStorageSync('newChooseCityList'),
    locationInfo: {
      latitude: undefined,
      longitude: undefined
    },
    locationTime: null,
    locationInfoLast: undefined
  }),

  getters: {
    getChooseCityList (state: LocationState) {
      if (!state.chooseCityList) {
        const chooseCityList = commonUtil.pySegSort(cityList, (item: any) => {
          return item.s || '';
        });
        state.chooseCityList = chooseCityList;
        uni.setStorage({ key: 'newChooseCityList', data: chooseCityList });
      }
      return state.chooseCityList;
    }
  },

  actions: {
    init () {
      this.setCurCity();
    },
    setChooseCityList (info: never[]) {
      this.chooseCityList = info || [];
    },
    setCurCity (curCity?: CityInfo) {
      // 如果为空则存储默认值
      !curCity && (curCity = DEFAULT_CITY);
      curCity.default = false;
      this.curCity = curCity;
      this.setCity(curCity.n);
    },
    setCity (cityName?: string) {
      this.city = cityName;
    },
    setLocationInfo (locationInfo: any) {
      this.locationInfoLast = this.locationInfo;
      this.locationInfo = locationInfo;
      this.locationTime = new Date().getTime();
    },
    async queryCity (qString: string) {
      if (!qString || qString === '') return null;
      return commonUtil.pyFilter(cityList, qString, item => item.n || '', item => item.s || '');
    }
  },

  persist: {
    paths: ['chooseCityList', 'curCity', 'city', 'locationInfo', 'locationInfoLast', 'locationTime']
  }
});

export default locationStore;
