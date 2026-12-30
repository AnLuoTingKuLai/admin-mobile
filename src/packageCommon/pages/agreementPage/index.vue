<template>
  <z-paging
    ref="pagingRef"
    :auto="false"
    :refresher-enabled="false"
    :loading-more-enabled="false"
  >
    <template #top>
      <ad-nav
        show-back
        :title="pageConfig.name"
      ></ad-nav>
    </template>
    <web-view :src="pageConfig.httpUrl"></web-view>
  </z-paging>
</template>
<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app';
import { ref, reactive, computed } from 'vue';
export interface Props {
  title: string;
}
const props = withDefaults(defineProps<Props>(), {
  title: ''
});
const pageConfig = ref({
  name: '',
  httpUrl: ''
});
const pageMap:any = new Map([
  // 用户服务协议：当前联调统一打开百度
  ['user', {
    name: '用户服务协议',
    httpUrl: 'https://www.baidu.com'
  }],
  // 隐私协议：当前联调统一打开百度
  ['privacy', {
    name: '隐私协议',
    httpUrl: 'https://www.baidu.com'
  }]
]);

onLoad(async (options) => {
  if (options?.type) {
    const type = options?.type;
    pageConfig.value = pageMap.get(type);
  }
});

</script>

<style scoped lang="scss">

</style>
