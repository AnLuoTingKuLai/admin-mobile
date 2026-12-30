import commonApi from '@/api/modules/commonApi';
import wxUtil from '@/utils/modules/wxUtil';
import { useCommonStore } from '@/stores';

interface ShareOption {
  title?:string;
  imageUrl?:string;
  desc?:string;
}

export default function useWxJsSdk () {
  const commonStore = useCommonStore();
  const init = async ({ count, isInitShare, shareOption }:{count?:number, isInitShare?:boolean, shareOption?:ShareOption } = { count: 1, isInitShare: false }) => {
    console.log('获取微信初始化', commonStore.wxConfigInit);
    if (!commonStore.wxConfigInit) {
      try {
        console.log('获取微信初始化配置');
        const urlPath = location.href.split('#')[0];
        const res = await commonApi.getWxConfig(urlPath);
        console.log('微信sdk初始化');
        isInitShare && initSetShare(shareOption);
        const data = await wxUtil.init(res);
        console.log('微信sdk初始化成功', res, `paht:${urlPath}`);
        // commonStore.setWxConfigInit(true);
        return data;
      } catch (err) {
        console.error('初始化失败', err);
        if (count === 3) {
          console.error('微信配置初始化失败');
          uni.$mq.showModal({
            content: '微信配置初始化失败，请刷新页面重试',
            showCancel: false
          });
        } else {
          setTimeout(function () {
            count = count + 1;
            init({ count });
          }, 100);
        }
      }
    }
  };

  const initSetShare = (shareOption:ShareOption = {}) => {
    uni.$mq.setShare({
      title: shareOption.title || '本地生活',
      imageUrl: shareOption.imageUrl || 'https //hw.zrfilm.com/live-project/zr/file/7eb6a9d1-e204-4385-a14e-c80bd3031f7d.png',
      desc: shareOption.desc || '本地生活'
    });
  };
  return {
    init
  };
}
