declare namespace wx {
  function config(config: {
    debug?: boolean;
    appId: string;
    timestamp: number;
    nonceStr: string;
    signature: string;
    jsApiList: string[];
    openTagList?: string[];
  }): void;

  function ready(fn: () => void): void;

  function error(fn: (err: any) => void): void;

  function updateAppMessageShareData(config: {
    title: string;
    desc: string;
    link: string;
    imgUrl: string;
    success?: () => void;
    cancel?: () => void;
  }): void;

  function updateTimelineShareData(config: {
    title: string;
    link: string;
    imgUrl: string;
    success?: () => void;
    cancel?: () => void;
  }): void;

  function onMenuShareAppMessage(config: {
    title: string;
    desc: string;
    link: string;
    imgUrl: string;
    type?: string;
    dataUrl?: string;
    success?: () => void;
    cancel?: () => void;
  }): void;

  function onMenuShareTimeline(config: {
    title: string;
    link: string;
    imgUrl: string;
    success?: () => void;
    cancel?: () => void;
  }): void;

  // 其他 API 如 wx.chooseImage、wx.getLocation 可按需添加
}
