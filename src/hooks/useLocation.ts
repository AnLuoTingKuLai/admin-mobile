import { computed } from 'vue';
import { getLocation } from '@/utils/modules/map';
import logger from '@/utils/modules/logger';
import cityList from '@/config/cityList';
import { useLocationStore } from '@/stores';
import type { CityInfo } from '@/stores/types/locationStore';

export default function useLocation () {
  const locationStore = useLocationStore();
  const curCity = computed(
    () => {
      return locationStore.curCity;
    }
  );
  const locationInfoLast = computed(
    () => {
      return locationStore.locationInfoLast;
    }
  );

  /**
   * @description 调用定位
   * @param {Boolean} isShowAlert 定位失败时是否弹窗展示
   */
  const onLocation = async (isShowAlert: boolean = true) => {
    // 如果curCity为空则赋默认值
    if (!curCity.value) {
      locationStore.setCurCity();
    }

    // 获取并保存当前位置信息
    const res = await getLocation();
    // 定位失败则手动选择城市 某些情况下请求成功但res.city会为空
    if (res.city === '定位失败' || !res.city) {
      if (locationInfoLast.value?.city === '定位失败' && curCity.value) return;
      if (!isShowAlert) return;
      return;
    }
    logger.info('定位数据', res);
    // 需要拷贝 否则因为过滤后的数据仍然是对象 使用该对象赋值后 赋值的值会与cityList关联
    const data = cityList.find(v => {
      return v.n.indexOf(res.city) >= 0;
    });
    // 如果定位城市===当前城市则选当前城市
    if (res.city === curCity.value.n) {
      return;
    }

    // 如果curCity是默认值 则直接更改不询问
    if (curCity.value.default) {
      locationStore.setCurCity(data as CityInfo);
    }

    // await uniTools.showModal({ content: `目前定位到您在${res.city}是否切换到该城市进行查看？` }).then(() => {
    //   locationStore.setCurCity(data as CityInfo);
    // }).catch(() => {
    //   logger.info('用户拒绝变更城市');
    // });
  };

  return {
    onLocation
  };
}
