// 客户端的channelId 根据链接、缓存、后台返回的数据（前面两种方法没有获取到channelId的情况）
import { API_INFO, BASE_URL, SIGN_SECRET } from '@/config';
import eventManager from '@/utils/modules/eventManager';
import signUtil from '@/utils/modules/signUtil';
import { useAccountStore } from '@/stores';
import { useLogin } from '@/hooks/useLogin';

const needLoginErrnoCode = [10000];
const FETCH_INIT_URL: string[] = [];

class InitFetchEventManager {
  private codeFetch: number;
  constructor () {
    this.codeFetch = 0;
  }

  getCodeFetch () {
    return this.codeFetch;
  }

  setCodeFetch (codeFetch: number) {
    this.codeFetch = codeFetch;
    if (+codeFetch === 2) eventManager.eventUtil.emitEvent('observersInitFetch');
  }

  observers () {
    return new Promise<void>((resolve) => {
      if (this.codeFetch === 2) {
        resolve();
        return;
      }
      eventManager.eventUtil.once('observersInitFetch', resolve);
      this.codeFetch === 0 && this.isInitFetch();
    });
  }

  isInitFetch () {
    this.codeFetch === 0 && this.initFetch();
  }

  initCodeFetch () {
    this.setCodeFetch(0);
  }

  async initFetch () {
    try {
      this.setCodeFetch(1);
      // 处理全局前置请求
      this.setCodeFetch(2);
    } catch (err) {
      this.initCodeFetch();
    }
  }
}

class IsWaitEventManager {
  private state: boolean;
  constructor () {
    this.state = false;
  }

  getState () {
    return this.state;
  }

  setState (state: boolean) {
    this.state = state;
    if (!state) eventManager.eventUtil.emitEvent('observersWait');
  }

  observers () {
    return new Promise<void>((resolve) => {
      if (!this.state) {
        resolve();
        return;
      }
      eventManager.eventUtil.once('observersWait', resolve);
    });
  }
}
const isWaitUtil = new IsWaitEventManager();
const initFetchUtil = new InitFetchEventManager();
const resetApi = async (response: { config: { method: any; url: any; data: any } }) => {
  initFetchUtil.initCodeFetch();
  // @ts-ignore
  const { method, url, data, params } = response.config;
  // 登录信息过期则 重新签名使用未登录的token
  return (await method) === 'GET' ? apiGet(url, params) : apiPost(url, data);
};

const initConfig = (header: any = {}) => {
  // 初始化配置
  uni.$mq.http.setConfig(
    (config: {
      baseURL: string;
      timeout: number;
      header: {
        'content-type': string;
        'Access-Control-Allow-Origin': string;
        'app-id': string;
        'api-version': string;
      };
    }) => {
      /* config 为默认全局配置 */
      // #ifdef H5
      config.baseURL = '/api';
      // #endif
      // #ifndef H5
      // 非 H5 没有开发代理，直接请求本地后端地址
      config.baseURL = BASE_URL;
      // #endif
      config.timeout = 30000; /* 根域名 */
      config.header = {
        'content-type': 'application/json;charset=UTF-8',
        'Access-Control-Allow-Origin': '*',
        'app-id': API_INFO.APP_ID,
        'api-version': API_INFO.API_VERSION,
        ...header
      };
      return config;
    }
  );
};

interface InterceptorsRequestConfig {
    url: string;
    header: { ['C-Access-Token']: string; timestamp: string; sign: string; appid: string, ownChannel:string | number };
    params: { sign?: any; t?: any };
    data: string;
    method: string;
}
type GetSignFnType = (params: {
  config:InterceptorsRequestConfig,
  timestamp: string
}) => string;

const getSign:GetSignFnType = ({ config, timestamp }) => {
  const signParams = Object.assign({}, config.params, { timestamp });
  if (typeof config.data === 'string') config.data = JSON.parse(config.data);
  if (config.method.toUpperCase() === 'POST' && config.data) {
    Object.assign(signParams, config.data);
  }
  const sign = signUtil.getSign(signParams, SIGN_SECRET);
  return sign;
};

// 初始化API配置
const initApi = () => {
  initConfig();
  const accountStore = useAccountStore();
  const { onLoginFn, onWxAutoLoginHandle } = useLogin();
  // 设置请求拦截器
  uni.$mq.http.interceptors.request.use(
    async (config:InterceptorsRequestConfig) => {
      // uni.showLoading({ title: '加载中...' });
      const isFetchInitUrl = FETCH_INIT_URL.indexOf(config.url) > -1;
      // 检测参数是否初始化
      if (!isFetchInitUrl) await initFetchUtil.observers();
      // 检测是否等待请求
      await isWaitUtil.observers();

      const token = accountStore.token;
      config.header['C-Access-Token'] = token || '';
      if (!config.params) config.params = {};

      // 添加t
      const timestamp = (new Date().getTime()).toFixed(0);
      const sign = getSign({ config, timestamp });
      // 添加sign&t&appid
      config.header.sign = sign;
      config.header.timestamp = timestamp;
      config.header.appid = process.env.SIGN_APPID;
      return config;
    },
    (config: any) => {
      // 可使用async await 做异步操作
      return Promise.reject(config);
    }
  );

  // 响应拦截器
  uni.$mq.http.interceptors.response.use(
    async (response: {
      header?: any;
      errMsg?: any;
      config: any;
      data?: any;
      headers?: any;
    }) => {
      // #ifndef H5 || MP-BAIDU
      if (response.errMsg.indexOf('request:fail') !== -1) {
        uni.$mq.logger.error('请求错误:', {
          url: response.config.baseURL + response.config.url,
          data: response.config.data,
          params: response.config.params,
          res: response.data,
          errMsg: response.errMsg,
          authorization: response.config.header.authorization
        });
        uni.$mq.showToast('服务器未响应,请稍后重试');
        return Promise.reject("服务器未响应,请稍后重试"); // eslint-disable-line
      }
      // #endif
      const data = response.data;
      data.message = data.message || data.msg;
      const code = +(response?.data?.code || 0);
      const header = response.header || response.headers;
      if (header) {
        if (/image/.test(header['Content-Type'] || header['content-type'])) {
          return data;
        }
        if (/^text\/html.*/.test(header['Content-Type'] || header['content-type'])) {
          return data;
        }
      }
      if (data.ret || data.code === 200) {
        uni.$mq.hideLoading();
        return data.result === undefined ? {} : data.result;
      } else {
        uni.$emit('z-paging-error-emit');
        uni.$mq.logger.error('请求错误:', {
          url: response.config.baseURL + response.config.url,
          data: response.config.data,
          params: response.config.params,
          res: response.data,
          authorization: response.config.header.authorization
        });

        // 登录异常code效验
        if ([10000].includes(code)) {
          initFetchUtil.initCodeFetch();
          uni.$mq.showToast('请登录');
          // h5登录的给用户跳转到登出页面

          //  清空用户缓存信息
          accountStore.clearLoginData();

          // #ifdef h5
          onLoginFn();
          // #endif

          // #ifndef h5
          await onWxAutoLoginHandle();
          // #endif

          return Promise.reject(data.message);
        } else if ([10001].includes(code)) {
          // 静默授权登录
          accountStore.setIsAuthorization(false);
        } else {
          // 基础异常处理
          response.config.header['Is-Show-Toast'] &&
           uni.showToast({ title: data.message || '未知错误', icon: 'none' });
          uni.$mq.logger.error(`${data.message}:`, {
            url: response.config.baseURL + response.config.url,
            data: response.config.data,
            params: response.config.params,
            res: response.data,
            authorization: response.config.header.authorization
          });
          // uni.$mq.showToast(data.message || '未知错误');
        }
        uni.$mq.hideLoading();
        return Promise.reject(data.message);
      }
    },
    (error: {
      response: { status: any };
      code: string | number;
      message: string | string[];
      msg: any;
    }) => {
      console.error(error);
      uni.$mq.hideLoading();
      uni.$emit('z-paging-error-emit');
      // if (error && error.response && error.response.status) {
      //   switch (error.response.status) {
      //     case 400:
      //       uni.$mq.showToast('签名错误');
      //                 return Promise.reject("签名错误"); // eslint-disable-line
      //     case 401:
      //       uni.$mq.showToast('请登录');
      //                 return Promise.reject("请登录"); // eslint-disable-line
      //     case 502:
      //       uni.$mq.showToast('服务器重启中，请稍后重试');
      //                 return Promise.reject("服务器重启中，请稍后重试"); // eslint-disable-line
      //     case 404:
      //       uni.$mq.showToast('出小差啦~，请稍后重试');
      //                 return Promise.reject("出小差啦~，请稍后重试"); // eslint-disable-line
      //     default:
      //       break;
      //   }
      // }
      uni.showToast({ title: '网络异常，请稍后重试', icon: 'none' });
      return Promise.reject(error || '网络异常，请稍后重试');
    }
  );
};

const apiGet = (url: any, params: any, isShowToast = true) => {
  initConfig({ 'Is-Show-Toast': isShowToast });
  return uni.$mq.http.get(url, { params, header: { 'Is-Show-Toast': isShowToast } });
};

const apiPost = (url: any, params: any, isShowToast = true) => {
  initConfig({ 'Is-Show-Toast': isShowToast });
  return uni.$mq.http.post(url, params, { header: { 'Is-Show-Toast': isShowToast } });
};

const apiPut = (url: any, params: any, isShowToast = true) => {
  initConfig({ 'Is-Show-Toast': isShowToast });
  return uni.$mq.http.put(url, params, { header: { 'Is-Show-Toast': isShowToast } });
};

const apiUploadFile = (url: any, params: any, filePath: any) => {
  return uni.$mq.http.put(url, { params, filePath });
};

export { initApi, apiGet, apiPost, apiPut, apiUploadFile };
