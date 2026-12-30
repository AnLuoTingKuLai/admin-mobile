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
        title="地图"
      ></ad-nav>
    </template>
    <map
      style="width: 100%; height: 99.8vh"
      :longitude="locationInfo.longitude"
      :latitude="locationInfo.latitude"
      scale="16"
      :markers="markers"
      show-location
    />
  </z-paging>
</template>

<script setup lang="ts">
import { ref, type Ref } from 'vue';
import { onLoad, type map } from '@dcloudio/uni-app';
import { useMapLocationInfo } from '@/stores';
import locationIcon from '@/assets/images/public/location.png';
import { bMapTransQQMap } from '@/utils/modules/map';

const mapLocationInfo = useMapLocationInfo();

const pagingRef = ref();

export interface LocationInfo {
  latitude?:string;
  longitude?:string;
}
export interface Markers extends LocationInfo{
  id: number;
  title?: string;
  iconPath?: string;
  covers?: any;
  width: number;
  height: number;
}

const locationInfo:Ref<LocationInfo> = ref({
  latitude: '',
  longitude: ''
});
const markers:Ref<Markers[]> = ref([]);

onLoad(async (options) => {
  if (options?.latitude) {
    const res = bMapTransQQMap(options?.longitude, options?.latitude);
    locationInfo.value.latitude = res.lat + '';
    locationInfo.value.longitude = res.lng + '';
  } else {
    const res = bMapTransQQMap(Number(mapLocationInfo.locationInfo.longitude), Number(mapLocationInfo.locationInfo.latitude));
    locationInfo.value = {
      latitude: res.lat + '',
      longitude: res.lng + ''
    };
  }
  markers.value = [{ id: 1, ...locationInfo.value, iconPath: locationIcon, width: 40, height: 40 }];
});

</script>

<style scoped lang="scss">
</style>
