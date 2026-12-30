import wx from 'weixin-js-sdk';
import logger from '@/utils/modules/logger';

interface Config {
  debug: boolean;
  appid: string;
  timestamp: string;
  nonceStr: string;
  signature: string;
}
interface PayInfo {
  timeStamp: string;
  nonceStr: string;
  package: string;
  signType: string;
  paySign: string;
  appId: string;
}

/**
 * @description 微信网页工具类
 */
export default {
  /**
     * @description 微信网页SDK初始化
     * @param {Object} config 配置
     * @param {Boolean} config.debug 开启调试模式,调用的所有api的返回值会在客户端alert出来，若要查看传入的参数，可以在pc端打开，参数信息会通过log打出，仅在pc端时才会打印。
     * @param {String} config.appId 必填，公众号的唯一标识
     * @param {String} config.timestamp 必填，生成签名的时间戳
     * @param {String} config.nonce 必填，生成签名的随机串
     * @param {String} config.signature 必填，签名
     */
  init (config: Config) {
    return new Promise((resolve, reject) => {
      wx.config({
        debug: config.debug,
        appId: config.appid,
        timestamp: config.timestamp,
        nonceStr: config.nonceStr,
        signature: config.signature,
        jsApiList: [
          'chooseWXPay',
          'scanQRCode',
          'onMenuShareTimeline',
          'onMenuShareAppMessage',
          'onMenuShareQZone',
          'onMenuShareQQ',
          // 'chooseImage',
          // 'uploadImage',
          // 'getLocalImgData',
          'hideMenuItems',
          'showMenuItems',
          'hideOptionMenu',
          'showOptionMenu',
          'hideAllNonBaseMenuItem',
          'showAllNonBaseMenuItem',
          'getLocation'
        ], // 必填，需要使用的JS接口列表，所有JS接口列表见附录2
        openTagList: [
          'wx-open-subscribe',
          'wx-open-launch-app',
          'wx-open-launch-weapp'
        ],
        success: function () {
          logger.info('微信sdk初始化成功');
        }
      });
      wx.ready(function () {
        wx.checkJsApi({
          jsApiList: [
            'chooseWXPay'
          ],
          openTagList: [
            'wx-open-subscribe',
            'wx-open-launch-app'
          ],
          success: resolve
        });
      });
      wx.error(reject);
    });
  },
  /**
     * @description 微信支付
     * @param {Object} payInfo
     * @param {String} payInfo.timeStamp 必填，支付签名时间戳，注意微信jssdk中的所有使用timestamp字段均为小写。但最新版的支付后台生成签名使用的timeStamp字段名需大写其中的S字符
     * @param {String} payInfo.nonceStr 必填，支付签名随机串，不长于 32 位
     * @param {String} payInfo.package 必填，统一支付接口返回的prepay_id参数值，提交格式如：prepay_id=\*\*\*）
     * @param {String} payInfo.signType 必填，签名方式，默认为'SHA1'，使用新版支付需传入'MD5'
     * @param {String} payInfo.paySign 必填，支付签名
     * @param {String} payInfo.appId 必填，公众号的唯一标识
     */
  pay (payInfo: PayInfo) {
    return new Promise((resolve, reject) => {
      wx.chooseWXPay({
        debug: false,
        timestamp: payInfo.timeStamp,
        nonceStr: payInfo.nonceStr,
        package: payInfo.package,
        signType: payInfo.signType,
        paySign: payInfo.paySign,
        appId: payInfo.appId,
        success: (res: any) => {
          resolve(res);
        },
        // 支付取消回调函数
        cancel: (err: any) => {
          reject(err);
        },
        fail: (err: any) => {
          reject(err);
        }
      });
    });
  },
  /**
     * @description 关闭微信网页
     */
  closeWindow () {
    wx.closeWindow();
  }
};
