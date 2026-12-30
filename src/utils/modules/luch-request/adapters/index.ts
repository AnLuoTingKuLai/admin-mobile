import buildURL from '../helpers/buildURL';
import buildFullPath from '../core/buildFullPath';
import settle from '../core/settle';
import { isUndefined } from '../utils';

/**
 * 返回可选值存在的配置
 * @param {Array} keys - 可选值数组
 * @param {Object} config2 - 配置
 * @return {{}} - 存在的配置项
 */
const mergeKeys = (keys: any[], config2: { [x: string]: any; }): {} => {
  const config = {};
  keys.forEach((prop) => {
    if (!isUndefined(config2[prop])) {
      // @ts-ignore
      config[prop] = config2[prop];
    }
  });
  return config;
};
export default (config: { [x: string]: any; baseURL?: any; url?: any; params?: any; header?: any; fullPath?: any; method?: any; fileType?: any; filePath?: any; name?: any; timeout?: any; getTask?: any; }) => new Promise((resolve, reject) => {
  const fullPath = buildURL(buildFullPath(config.baseURL, config.url), config.params);
  const _config = {
    url: fullPath,
    header: config.header,
    complete: (response: { config: { [x: string]: any; baseURL?: any; url?: any; params?: any; header?: any; fullPath?: any; method?: any; fileType?: any; filePath?: any; name?: any; timeout?: any; getTask?: any; }; data: string; }) => {
      config.fullPath = fullPath;
      response.config = config;
      try {
        // 对可能字符串不是json 的情况容错
        response.data = JSON.parse(response.data);
        // eslint-disable-next-line no-empty
      } catch (e) {
      }
      settle(resolve, reject, response);
    }
  };
  let requestTask;
  if (config.method === 'UPLOAD') {
    delete _config.header['content-type'];
    delete _config.header['Content-Type'];
    const otherConfig = {
      // #ifdef MP-ALIPAY
      fileType: config.fileType,
      // #endif
      filePath: config.filePath,
      name: config.name
    };
    const optionalKeys = [
      // #ifdef APP-PLUS || H5
      'files',
      // #endif
      // #ifdef H5
      'file',
      // #endif
      // #ifdef H5 || APP-PLUS
      'timeout',
      // #endif
      'formData'
    ];
    // @ts-ignore
    requestTask = uni.uploadFile({ ..._config, ...otherConfig, ...mergeKeys(optionalKeys, config) });
  } else if (config.method === 'DOWNLOAD') {
    // #ifdef H5 || APP-PLUS
    if (!isUndefined(config.timeout)) {
      // @ts-ignore
      _config.timeout = config.timeout;
    }
    // #endif
    // @ts-ignore
    requestTask = uni.downloadFile(_config);
  } else {
    const optionalKeys = [
      'data',
      'method',
      // #ifdef H5 || APP-PLUS || MP-ALIPAY || MP-WEIXIN
      'timeout',
      // #endif
      'dataType',
      // #ifndef MP-ALIPAY
      'responseType',
      // #endif
      // #ifdef APP-PLUS
      'sslVerify',
      // #endif
      // #ifdef H5
      'withCredentials',
      // #endif
      // #ifdef APP-PLUS
      'firstIpv4'
      // #endif
    ];
    // @ts-ignore
    requestTask = uni.request({ ..._config, ...mergeKeys(optionalKeys, config) });
  }
  if (config.getTask) {
    config.getTask(requestTask, config);
  }
});
