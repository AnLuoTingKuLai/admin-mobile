/**
 * @description 显示消息提示框
 * @param {String} title 展示的信息
 * @param {Object} icon 展示的信息icon
 * @param {Number} duration 展示的时间
 */
function showToast (title: any, icon: 'success' | 'loading' | 'error' | 'none' | 'fail' | 'exception' = 'none', duration = 3000) {
  // #ifdef MP-BAIDU || MP-ALIPAY || H5 || MP-KUAISHOU
  // 百度小程序中Loading与Toast不同 无法覆盖
  uni.hideLoading();
  // #endif
  uni.showToast({
    title,
    icon,
    duration
  });
}
/**
 * @description 显示 loading 提示框, 需主动调用 uni.hideLoading 才能关闭提示框。
 * @param {String} title 提示的文字内容，显示在loading的下方 默认：加载中...
 * @param {Boolean} mask 是否显示透明蒙层，防止触摸穿透，默认：false
 */
function showLoading (title = '加载中...', mask = true) {
  uni.showLoading({ title, mask });
}
/**
 * @description 隐藏 loading 提示框
 */
function hideLoading () {
  uni.hideLoading();
}
/**
 * @description 显示模态弹窗，可以只有一个确定按钮，也可以同时有确定和取消按钮。类似于一个API整合了 html 中：alert、confirm。
 * @param {Object} option 配置
 * @param {String} option.title 提示的标题
 * @param {String} option.content 提示的内容
 * @param {Boolean} option.showCancel 是否显示取消按钮，默认为 true
 * @param {String} option.cancelText 取消按钮的文字，默认为"取消"
 * @param {HexColor} [option.cancelColor='#616161'] 取消按钮的文字颜色
 * @param {String} option.confirmText 确定按钮的文字，默认为"确定"
 * @param {HexColor} [option.confirmColor='#7F6AEB'] 确定按钮的文字颜色
 * @param {Boolean} option.editable 是否显示输入框
 * @param {String} option.placeholderText 显示输入框时的提示文本
 */
function showModal (option = {}) {
  const d = {
    title: '温馨提示',
    duration: 3000,
    mask: true
  };
  const data = { ...d, ...option };
  return new Promise((resolve, reject) => {
    uni.showModal({
      confirmColor: '#7F6AEB',
      cancelColor: '#616161',
      ...data,
      success (res: { confirm: unknown; cancel: any; }) {
        if (res.confirm) {
          resolve(res.confirm);
        } else {
          reject(res.cancel);
        }
      }
    });
  });
}
/**
 * @description 支付
 * @param {Object} option - 配置
 * @param {String} option.provider 服务提供商，通过 uni.getProvider 获取。必填
 * @param {String|Object} option.orderInfo 订单数据。必填
 * @param {String} option.timeStamp 时间戳从1970年1月1日至今的秒数，即当前的时间。 微信小程序必填
 * @param {String} option.nonceStr 随机字符串，长度为32个字符以下。 微信小程序必填
 * @param {String} option.package 统一下单接口返回的 prepay_id 参数值，提交格式如：prepay_id=xx。 微信小程序必填
 * @param {String} option.signType 签名算法，应与后台下单时的值一致 微信小程序必填
 * @param {String} option.paySign 签名，具体签名方案参见 微信小程序支付文档 微信小程序必填
 * @param {Array} option.bannedChannels 需要隐藏的支付方式，详见 百度小程序支付文档
 * @param {Number} option.service 固定值：5（拉起小程序收银台）开发者如果不希望使用字节跳动小程序收银台，service设置为3/4时，可以直接拉起微信/支付宝进行支付：service=3： 微信API支付，不拉起小程序收银台；service=4： 支付宝API支付，不拉起小程序收银台。其中service=3、4，仅在1.35.0.1+基础库(头条743+)支持 字节跳动小程序必填
 * @param {Number} option._debug 仅限调试用，上线前去掉该参数。_debug=1时，微信支付期间可以看到中间报错信息，方便调试
 * @param {Function} option-getOrderStatus 商户前端实现的查询支付订单状态方法（该方法需要返回个Promise对象）。 service=3、4时不需要传。 字节跳动小程序必填
 */
function requestPayment (option: any) {
  return new Promise(resolve => {
    uni.requestPayment({
      ...option,
      success (res: unknown) {
        resolve(res);
      },
      fail (res: unknown) {
        resolve(res);
      }
    });
  });
}
/**
 * @description 设置系统剪贴板的内容。
 * @param {String} data 需要设置的内容.
 * @param {Boolean} showToast 配置是否弹出提示，默认弹出提示.
 */
function copyText (data: any, showToast = true) {
  return new Promise<void>((resolve, reject) => {
    uni.setClipboardData({
      data,
      showToast: false,
      success: function () {
        if (showToast) uni.$mq.showToast('复制成功');
        resolve();
      },
      fail: function (e: any) {
        if (showToast) uni.$mq.showToast('复制失败');
        console.error(e);
        reject(e);
      }
    });
  });
}
/**
 * @description 获取内容大小和位置
 * @param {String} selector 此参数为元素节点，可以是id或者class，比如"#user-name"，".box"
 * @param {Object} _this 节点this setup通过getCurrentInstance获取
 * @param {Boolean} all 是否返回全部节点信息，当页面有多个相同selector的元素时，all为true，会以数组形式返回所有节点的信息(结果为数组，数组元素为对象)，否则只返回第一个节点的信息(结果为一个对象)
 * @return {Promise}
 */
function getRect (selector: any, _this: any, all = false) {
  return new Promise((resolve) => {
    uni.createSelectorQuery()
      .in(_this)[all ? 'selectAll' : 'select'](selector)
      .boundingClientRect((rect: unknown) => {
        if (all && Array.isArray(rect) && rect.length) {
          resolve(rect);
        }
        if (!all && rect) {
          resolve(rect);
        }
      })
      .exec();
  });
}
/**
 * @description uni工具类
 */
export default {
  showToast,
  showLoading,
  hideLoading,
  showModal,
  requestPayment,
  copyText,
  getRect
};
