<template>
  <view class="preloadFile">
    <template
      v-for="(item,index) in linkLinst"
      :key="index"
    >
      <template v-if="item.type === 'image'">
        <img
          v-show="isShowDom"
          :src="item.url"
          alt=""
        >
      </template>
    </template>
  </view>
</template>

<script setup lang="ts">
import { computed, ref, type Ref } from 'vue';
import { type preloadFileItem } from './index';

import commonUtils from '@/utils/modules/commonUtils';
const defaultBgImageSrc = commonUtils.concatWebPic('/common/bg1.jpg');
const defaultBgImageSrc2 = commonUtils.concatWebPic('/common/nav_bac.png');

export interface Props {
  preloadFileList?:preloadFileItem[]
}

const props = withDefaults(defineProps<Props>(), {
  preloadFileList: () => ([])
});

const isShowDom = ref(false);

const staticLinkLinst:Ref<preloadFileItem[]> = ref([{
  type: 'image',
  url: defaultBgImageSrc
}, {
  type: 'image',
  url: defaultBgImageSrc2
}]);

const linkLinst = computed(():preloadFileItem[] => {
  const list:preloadFileItem[] = [...staticLinkLinst.value, ...props.preloadFileList];
  return list;
});
</script>

<style scoped lang="scss">
.preloadFile {
  width:0;
  height: 0;
  overflow: 0;
}
</style>
