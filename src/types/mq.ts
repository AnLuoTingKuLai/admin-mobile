import type { Logger } from '@/types/logger';
import type { CommonUtils } from '@/types/commonUtils';

export interface UniTools {
    /**
     * @description 显示消息提示框
     * @param {String} title 展示的信息
     * @param {Object} icon 展示的信息icon
     * @param {Number} duration 展示的时间
     */
    showToast: (title: string, icon?: 'success' | 'loading' | 'error' | 'none' | 'fail' | 'exception', duration?: number) => void;
    /**
     * @description 显示 loading 提示框, 需主动调用 uni.hideLoading 才能关闭提示框。
     * @param {String} title 提示的文字内容，显示在loading的下方 默认：加载中...
     * @param {Boolean} mask 是否显示透明蒙层，防止触摸穿透，默认：false
     */
    showLoading: (title: string, mask?: boolean) => void;
    /**
     * @description 隐藏 loading 提示框
     */
    hideLoading: () => void;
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
    showModal: (option: any) => Promise<any>;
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
    requestPayment: (title: string, mask: boolean) => void;
    /**
     * @description 设置系统剪贴板的内容。
     * @param {String} data 需要设置的内容.
     * @param {Boolean} showToast 配置是否弹出提示，默认弹出提示.
     */
    copyText: (data: any, showToast?: boolean) => Promise<any>;
    /**
     * @description 获取内容大小和位置
     * @param {String} selector 此参数为元素节点，可以是id或者class，比如"#user-name"，".box"
     * @param {Object} _this 节点this setup通过getCurrentInstance获取
     * @param {Boolean} all 是否返回全部节点信息，当页面有多个相同selector的元素时，all为true，会以数组形式返回所有节点的信息(结果为数组，数组元素为对象)，否则只返回第一个节点的信息(结果为一个对象)
     * @return {Promise}
     */
    getRect: (selector: any, _this: any, all?: boolean) => Promise<any>;
}
// 通用请求方法
export interface Http {
    // 拦截器
    interceptors: {
        // 请求拦截器
        request: any;
        // 响应拦截器
        response: any;
    };
    // 设置配置文件
    setConfig: (f: (arg0: any) => any) => void;
    middleware: (config: { url?: any; method?: string; data?: any; }) => void;
    request: (config: any) => void;
    get: (url: any, options?: any) => Promise<any>;
    post: (url: any, data: any, options?: any) => Promise<any>;

    // #ifndef MP-ALIPAY
    put: (url: any, data: any, options?: any) => Promise<any>;
    // #endif

    // #ifdef APP-PLUS || H5 || MP-WEIXIN || MP-BAIDU
    delete: (url: any, data: any, options: any) => void;
    // #endif

    // #ifdef H5 || MP-WEIXIN
    connect: (url: any, data: any, options: any) => void;
    // #endif

    // #ifdef  H5 || MP-WEIXIN || MP-BAIDU
    head: (url: any, data: any, options: any) => void;
    // #endif

    // #ifdef APP-PLUS || H5 || MP-WEIXIN || MP-BAIDU
    options: (url: any, data: any, options: any) => void;
    // #endif

    // #ifdef H5 || MP-WEIXIN
    trace: (url: any, data: any, options: any) => void;
    // #endif

    upload: (url: any, data: any, options: any) => void;
    download: (url: any, data: any, options: any) => void;
}
// 格式效验
export interface Test {
    // 验证电子邮箱格式
    email: (value: string) => boolean;
    // 验证手机格式
    mobile: (value: string) => boolean;
    // 验证URL格式
    url: (value: string) => boolean;
    // 验证日期格式
    date: (value: string) => boolean;
    // 验证ISO类型的日期格式
    dateISO: (value: string) => boolean;
    // 验证十进制数字
    number: (value: string) => boolean;
    // 验证字符串
    string: (value: string) => boolean;
    // 验证整数
    digits: (value: string) => boolean;
    // 验证身份证号码
    idCard: (value: string) => boolean;
    // 是否车牌号
    carNo: (value: string) => boolean;
    // 金额,只允许2位小数
    amount: (value: string) => boolean;
    // 中文
    chinese: (value: string) => boolean;
    // 只能输入字母
    letter: (value: string) => boolean;
    // 只能是字母或者数字
    enOrNum: (value: string) => boolean;
    // 验证是否包含某个值
    contains: (value: string | any[], param: any) => boolean;
    // 验证一个值范围[min, max]
    range: (value: number, param: number[]) => boolean;
    // 验证一个长度范围[min, max]
    rangeLength: (value: string | any[], param: number[]) => boolean;
    // 是否固定电话
    landline: (value: string) => boolean;
    // 判断是否为空
    empty: (value: string) => boolean;
    // 是否数组
    array: (value: string) => boolean;
    // 是否json字符串
    jsonString: (value: string) => boolean;
    // 是否对象
    object: (value: string) => boolean;
    // 是否短信验证码
    code: (value: string, len: number) => boolean;
    // 是否函数方法
    func: (value: string) => boolean;
    // 是否promise对象
    promise: (value: Promise<any>) => boolean;
    // 是否图片格式
    image: (value: string) => boolean;
    // 是否视频格式
    video: (value: string) => boolean;
    // 是否为正则对象
    regExp: (value: string) => boolean;
}

// 自定义扩展方法
export interface Mq extends CommonUtils, UniTools {
    // 路由跳转
    route: (options: any, params?: any) => void;
    // 路由拦截器
    routeIntercept?: () => void;
    // 日志输出
    logger: Logger;
    // 请求模块
    http: Http;
    // 签名模块
    sign: (params: { [x: string]: any; }, signKey: string) => string;
    // 规则效验
    test: Test
}
