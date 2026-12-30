<script setup lang="ts">
import { onLaunch, onLoad, onShow, onHide } from '@dcloudio/uni-app';
// #ifdef H5
import useWxJsSdk from '@/hooks/useWxJsSdk';
// #endif

onLaunch(async (options) => {
});

onShow(async (options) => {
  // #ifdef H5
  const wxJsSdk = useWxJsSdk();
  wxJsSdk.init();
  // #endif
});
onHide(() => {
  console.log('App Hide');
});
</script>
<style lang="scss">
/*每个页面公共css */
@use "@/assets/theme/index.scss";
@use "@/assets/styles/base.scss";
@use "@/assets/styles/reset.scss";
@use "@/assets/styles/flexbox.scss";
@use "@/assets/iconfont/iconfont.css";
page {
  font-size: 26rpx;
  background: $uni-bg-color;
  color: $uni-text-color;
  font-family:
      "PingFang SC",               /* 苹果细黑体 */
      "Noto Sans CJK SC",          /* 谷歌思源黑体，安卓和部分浏览器支持 */
      "Microsoft YaHei",           /* 微软雅黑，Windows中黑体替代 */
      "SimHei",                    /* 黑体，Windows */
      "Droid Sans Fallback",       /* 安卓老版本备选 */
      "Arial",
      sans-serif;
}

</style>
