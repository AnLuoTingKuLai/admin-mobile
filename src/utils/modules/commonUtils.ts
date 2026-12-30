import { IMG_DOMAIN } from '@/config';
// #ifdef H5
import wxUtil from './wxUtil';
// #endif
import type { ShareOptions } from '@/types/share';
import type { AccountInfo } from '@/types/account';
import test from '@/utils/modules/test';

/**
 * @description 版本号对比
 * @param {string} v1 最小要求版本号
 * @param {string} v2 版本号
 * @return {Boolean}
 */
function compareVersion (v1: string, v2: string): boolean {
  const v1s = v1.split('.');
  const v2s = v2.split('.');
  for (let i = 0, l = v2s.length; i < l; i++) {
    if (v2s[i] > v1s[i]) {
      return true;
    } else if (v2s[i] < v1s[i]) {
      return false;
    }
  }
  return true;
}
/**
 * @description 浅拷贝
 * @param {Object} obj
 * @return {any}
 */
const deep = (obj: any): any => JSON.parse(JSON.stringify(obj));
/**
 * @description 获取URL参数
 * @param {String} url
 * @return {Object}
 */
function getUrlParams (url: string): object {
  if (!url || url === '') {
    return {};
  }
  const search = url.split('?')[1];
  if (!search) {
    return {};
  }
  let obj: {};
  try {
    obj = JSON.parse(
      '{"' +
            search
              .replace(/"/g, '\\"')
              .replace(/&/g, '","')
              .replace(/=/g, '":"')
              .replace(/\+/g, ' ') +
            '"}'
    );
  } catch (err) {
    obj = JSON.parse(
      '{"' +
            decodeURIComponent(search)
              .replace(/"/g, '\\"')
              .replace(/&/g, '","')
              .replace(/=/g, '":"')
              .replace(/\+/g, ' ') +
            '"}'
    );
  }
  return obj;
}

/**
 * @description 对象转url参数
 * @param {Object} data 对象
 * @param {Boolean} isPrefix 是否自动加上"?"
 * @param {String} arrayFormat 规则 indices|brackets|repeat|comma
 * @return {String}
 */
function queryParams (data: any = {}, isPrefix: boolean = true, arrayFormat: string = 'brackets'): string {
  const prefix = isPrefix ? '?' : '';
  const _result = [];
  if (['indices', 'brackets', 'repeat', 'comma'].indexOf(arrayFormat) === -1) arrayFormat = 'brackets';
  for (const key in data) {
    const value = data[key];
    // 去掉为空的参数
    if (['', undefined, null].indexOf(value) >= 0) {
      continue;
    }
    // 如果值为数组，另行处理
    if (value.constructor === Array) {
      // e.g. {ids: [1, 2, 3]}
      switch (arrayFormat) {
        case 'indices':
          // 结果: ids[0]=1&ids[1]=2&ids[2]=3
          for (let i = 0; i < value.length; i++) {
            _result.push(`${key}[${i}]=${value[i]}`);
          }
          break;
        case 'brackets':
          // 结果: ids[]=1&ids[]=2&ids[]=3
          value.forEach((_value) => {
            _result.push(`${key}[]=${_value}`);
          });
          break;
        case 'repeat':
          // 结果: ids=1&ids=2&ids=3
          value.forEach((_value) => {
            _result.push(`${key}=${_value}`);
          });
          break;
        case 'comma':
          // 结果: ids=1,2,3
          // eslint-disable-next-line no-case-declarations
          let commaStr = '';
          value.forEach((_value) => {
            commaStr += (commaStr ? ',' : '') + _value;
          });
          _result.push(`${key}=${commaStr}`);
          break;
        default:
          value.forEach((_value) => {
            _result.push(`${key}[]=${_value}`);
          });
      }
    } else {
      _result.push(`${key}=${value}`);
    }
  }
  return _result.length ? prefix + _result.join('&') : '';
}
/**
 * @description 参数转urlSearch
 * @param {Object} params
 * @return {String} urlSearch
 */
function paramsToUrlSearch (params: any = {}): string {
  const param = [];
  for (const i in params) {
    const str = `${i}=${params[i]}`;
    param.push(str);
  }
  return param.join('&');
}
/**
 * @description 创建二维码
 * @param {String} content
 * @param {Object} options
 * {
 *    typeNumber: 1 // 码点大小 1-40，数字越大，码点越小，二维码会显得越密集,
 *    errorCorrectLevel: 'Q' // 纠错等级 H等级最高(30%) L','M','Q','H',
 *    size: 180
 * }
 * @return {String} 二维码链接
 */
// const createQrcode = (content, options = {}) => {
//   options.typeNumber = options.typeNumber || 1;
//   options.errorCorrectLevel = options.errorCorrectLevel || 'Q';
//   options.size = options.size || 180;
//   return qrcode.drawImg(content, options);
// };
/**
 * @description 合并图片链接
 * @param {String} content
 * @return {String}
 */
const concatWebPic = (content: string): string => {
  return `${IMG_DOMAIN}${content}`;
};
/**
 * @description 合并对象
 * @param {Object} target
 * @param {Object} source
 * @return {Object}
 */
const merge = (target: any, source: any): any => {
  if (typeof target !== 'object') {
    target = {};
  }
  if (Array.isArray(source)) {
    return source.slice();
  }
  for (const property in source) {
    // eslint-disable-next-line no-prototype-builtins
    if (source.hasOwnProperty(property)) {
      if (target === null) { target = {}; }
      const sourceProperty = source[property];
      if (typeof sourceProperty === 'object') {
        target[property] = merge(target[property], sourceProperty);
        continue;
      }

      target = target || {};
      target[property] = sourceProperty;
    }
  }
  return target;
};
/**
 * @description 深度克隆
 * @param {object} obj 需要深度克隆的对象
 * @param cache 缓存
 * @returns {any} 克隆后的对象或者原值（不是对象）
 */
function deepClone (obj: any, cache: WeakMap<object, any> = new WeakMap()): any {
  if (obj === null || typeof obj !== 'object') return obj;
  if (cache.has(obj)) return cache.get(obj);
  let clone;
  if (obj instanceof Date) {
    clone = new Date(obj.getTime());
  } else if (obj instanceof RegExp) {
    clone = new RegExp(obj);
  } else if (obj instanceof Map) {
    clone = new Map(Array.from(obj, ([key, value]) => [key, deepClone(value, cache)]));
  } else if (obj instanceof Set) {
    clone = new Set(Array.from(obj, value => deepClone(value, cache)));
  } else if (Array.isArray(obj)) {
    clone = obj.map(value => deepClone(value, cache));
  } else if (Object.prototype.toString.call(obj) === '[object Object]') {
    clone = Object.create(Object.getPrototypeOf(obj));
    cache.set(obj, clone);
    for (const [key, value] of Object.entries(obj)) {
      clone[key] = deepClone(value, cache);
    }
  } else {
    clone = Object.assign({}, obj);
  }
  cache.set(obj, clone);
  return clone;
}
/**
 * @description JS对象深度合并
 * @param {object} target 需要拷贝的对象
 * @param {object} source 拷贝的来源对象
 * @returns {object|boolean} 深度合并后的对象或者false（入参有不是对象）
 */
function deepMerge (target: any = {}, source: any = {}): object | boolean {
  target = deepClone(target);
  if (typeof target !== 'object' || target === null || typeof source !== 'object' || source === null) return target;
  const merged = Array.isArray(target) ? target.slice() : Object.assign({}, target);
  for (const prop in source) {
    if (!Object.prototype.hasOwnProperty.call(source, prop)) continue;
    const sourceValue = source[prop];
    const targetValue = merged[prop];
    if (sourceValue instanceof Date) {
      merged[prop] = new Date(sourceValue);
    } else if (sourceValue instanceof RegExp) {
      merged[prop] = new RegExp(sourceValue);
    } else if (sourceValue instanceof Map) {
      merged[prop] = new Map(sourceValue);
    } else if (sourceValue instanceof Set) {
      merged[prop] = new Set(sourceValue);
    } else if (typeof sourceValue === 'object' && sourceValue !== null) {
      merged[prop] = deepMerge(targetValue, sourceValue);
    } else {
      merged[prop] = sourceValue;
    }
  }
  return merged;
}
/**
 * @description 小程序options.scene解码
 * @param {Object} options
 * @return {Object}
 */
const analysisScene = (options: any): object => {
  const newScene: any = {};

  if (!options) {
    return newScene;
  }

  // 普通传值
  for (const key in options) {
    if (Object.prototype.hasOwnProperty.call(options, key) && key !== 'scene') {
      newScene[key] = options[key];
    }
  }

  // 如果存在scene
  if (!options.scene) {
    return newScene;
  }

  // 小程序码传值
  const lastScene = decodeURIComponent(options.scene);
  const sceneArr = lastScene.split('&');
  sceneArr.forEach(item => {
    const arr = item.split('=');
    arr.length === 2 && (newScene[arr[0]] = arr[1]);
  });
  return newScene;
};
/**
 * @description 随机数
 * @param {Number} min
 * @param {Number} max
 * @return {Number}
 */
const random = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max + 1 - min)) + min;
};
/**
 * @description 设置页面分享
 * @param {Object} options
 * @param {String} channelId
 * @param {Object} userInfo
 */
const setShare = (options: ShareOptions = { imageUrl: '', noParam: '', path: '', title: '' }, channelId?: string, userInfo?: AccountInfo) => {
  const { title, path, imageUrl, noParam } = options;
  const pages = getCurrentPages();
  const view = pages[pages.length - 1];
  const promotersId = userInfo?.id;
  let search = '';
  // @ts-ignore
  channelId && (view.options.channelId = channelId);
  // 如果登录 且 手机号已绑定 则使用登录的id分享
  // @ts-ignore
  !view.options.promotersId && promotersId && userInfo?.phone && (view.options.promotersId = promotersId);
  console.log(view);
  // @ts-ignore
  const optionsKeys = Object.keys(view.options);
  if (optionsKeys.length !== 0) {
    const keys = optionsKeys.filter(key => noParam && noParam.indexOf(key) === -1);
    keys.forEach((key, index) => {
      // @ts-ignore
      search += `${key}=${view.options[key]}${keys.length !== index + 1 ? '&' : ''}`;
    });
  }
  // @ts-ignore
  let newPath = path || view.$page.fullPath;
  if (newPath.indexOf('?') !== -1) newPath = newPath.split('?')[0];
  // #ifdef MP-KUAISHOU
  newPath = newPath.replace('//', '/');
  // #endif
  if (view) {
    const shareAppMessage = {
      title: title || '本地生活',
      path: `${newPath}?${search}`,
      query: search,
      imageUrl
    };
    // #ifndef H5
    view.onShareAppMessage = function () {
      return shareAppMessage;
    };
    // #endif
    // #ifdef H5
    // @ts-ignore
    wxUtil.wxShare(shareAppMessage.title, `${location.origin}/${shareAppMessage.path}`, shareAppMessage.imageUrl);
    // #endif
  }
};
/**
 * @description 格式化距离
 * @param {Number} distance
 * @return {String}
 */
const formatDistance = (distance: number): string => {
  if (distance === null) return '--m';
  if (distance < 1000) return `${distance.toFixed(1)}m`;
  return `${(distance / 1000).toFixed(1)}km`;
};
/**
 * @description 格式化电话号码
 * @param {String} num 电话号码
 * @param {String} type 格式化格式 如3-3-4
 * @return {String}
 */
const formatMobile = (num: string, type: string = '3-3-4'): string => {
  let renum = '';
  let arr = [];
  let i;
  let m = 0;
  let n;
  if (type.indexOf('-') > -1) {
    arr = type.split('-');
    for (i = 0; i < arr.length; i++) {
      n = m + Number(arr[i]);
      renum += num.substring(m, n);
      if (i < arr.length - 1) renum += '-';
      m = n;
    }
  }
  return renum;
};
/**
 * @description 将数组通过 过滤方法进行分组
 * @param {Array} arr 要过滤的数组
 * @param {Function} getSortString 获取排序字符串
 * @return {Object | Null}
 */
const pySegSort = (arr: Array<any>, getSortString: Function): object | null => {
  if (!String.prototype.localeCompare) { return null; }
  if (!arr) { return null; }
  if (!getSortString) {
    getSortString = (a: any) => {
      return a;
    };
  }

  const result = {};
  arr.forEach(function (item) {
    const itemName = getSortString(item).toUpperCase()[0];
    // @ts-ignore
    if (result[itemName] === undefined) { result[itemName] = []; }
    // @ts-ignore
    result[itemName].push(item);
  });
  return result;
};
/**
 * @description 通过拼音进行过滤
 * @param {Array} arr 要过滤的数组
 * @param {String} filterStr 过滤参数
 * @param {Function} getPinyinString 获取拼音字符串
 * @param {Function} getNameString 获取名称字符串
 * @return {Array | Null}
 */
const pyFilter = (arr: any[], filterStr: string, getPinyinString: (a: any) => any, getNameString: (arg0: any) => string | any[]): Array<any> | null => {
  if (!String.prototype.localeCompare) { return null; }
  if (!filterStr) { return arr; }
  if (!arr) { return null; }
  if (!getPinyinString) {
    getPinyinString = (a) => a;
  }
  if (!getNameString) {
    getNameString = getPinyinString;
  }

  const curr: any[] = [];
  arr.forEach(item => {
    if (getPinyinString(item).indexOf(filterStr) >= 0 || getNameString(item).indexOf(filterStr.toUpperCase()) >= 0) {
      curr.push(item);
    }
  });
  return curr;
};
/**
 * @description 转换成异步方法
 * @param {Function} fn 要转换的方法
 * @return {Function}
 */
const toAsync = (fn: (arg0: any) => void): Function => {
  return async function (args: any) {
    return new Promise((resolve, reject) => {
      fn({
        ...(args || {}),
        success: (res: unknown) => resolve(res),
        fail: (err: any) => reject(err)
      });
    });
  };
};
/**
 * @description 转换成异步方法（数组格式）
 * @param {Array} names 要转换的方法名称
 * @return {Array}
 */
const toAsyncArray = (names: any): Promise<any>[] => {
  return (names || [])
    .map((name: string) => (
      {
        name,
        // @ts-ignore
        member: uni[name]
      }
    ))
    // .filter((t: { member: any; }) => typeof t.member === 'function')
    .reduce((r: { [x: string]: (args: any) => Promise<unknown>; }, t: { name: string | number; }) => {
      // @ts-ignore
      r[t.name] = toAsync(uni[t.name]);
      return r;
    }, {});
};
/**
 * @description 获取当前页面路径
 * @return {String}
 */
function page (): string {
  const pages = getCurrentPages();
  // 某些特殊情况下(比如页面进行redirectTo时的一些时机)，pages可能为空数组
  return '/' + pages[pages.length - 1]?.route ?? '';
}
/**
 * @description 获取系统信息同步接
 */
function sys () {
  return uni.getSystemInfoSync();
}
/**
 * @param {Number} len uuid的长度
 * @param {Boolean} firstU 将返回的首字母置为"u"
 * @param {Number} radix 生成uuid的基数(意味着返回的字符串都是这个基数),2-二进制,8-八进制,10-十进制,16-十六进制
 */
function guid (len: number = 32, firstU: boolean = true, radix?: number): string {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('');
  const uuid = [];
  // @ts-ignore
  radix = radix || chars.length;

  if (len) {
    // 如果指定uuid长度,只是取随机的字符,0|x为位运算,能去掉x的小数位,返回整数位
    for (let i = 0; i < len; i++) uuid[i] = chars[0 | Math.random() * radix];
  } else {
    let r;
    // rfc4122标准要求返回的uuid中,某些位为固定的字符
    uuid[8] = uuid[13] = uuid[18] = uuid[23] = '-';
    uuid[14] = '4';

    for (let i = 0; i < 36; i++) {
      if (!uuid[i]) {
        r = 0 | Math.random() * 16;
        uuid[i] = chars[(i === 19) ? (r & 0x3) | 0x8 : r];
      }
    }
  }
  // 移除第一个字符,并用u替代,因为第一个字符为数值时,该guuid不能用作id或者class
  if (firstU) {
    uuid.shift();
    return `u${uuid.join('')}`;
  }
  return uuid.join('');
}

/**
 * @description 添加单位，如果有rpx，upx，%，px等单位结尾或者值为auto，直接返回，否则加上px单位结尾
 * @param {string|number} value 需要添加单位的值
 * @param {string} unit 添加的单位名 比如px
 */
function addUnit (value: any = 'auto', unit: string = 'px' ?? 'px') {
  value = String(value);
  // 用uView内置验证规则中的number判断是否为数值
  return test.number(value) ? `${value}${unit}` : value;
}
/**
 * @description 去除空格
 * @param str
 * @param pos
 */
function trim (str: string, pos = 'both') {
  str = String(str);
  if (pos === 'both') {
    return str.replace(/^\s+|\s+$/g, '');
  }
  if (pos === 'left') {
    return str.replace(/^\s*/, '');
  }
  if (pos === 'right') {
    return str.replace(/(\s*$)/g, '');
  }
  if (pos === 'all') {
    return str.replace(/\s+/g, '');
  }
  return str;
}
/**
 * @description 样式转换
 * 对象转字符串，或者字符串转对象
 * @param {object | string} customStyle 需要转换的目标
 * @param {String} target 转换的目的，object-转为对象，string-转为字符串
 * @returns {object|string}
 */
function addStyle (customStyle: string | Record<string, string>, target: 'object' | 'string' = 'object') {
  if (!customStyle) return customStyle; // 处理空值
  if (typeof customStyle === 'object' && target === 'object') return customStyle;
  if (typeof customStyle === 'string' && target === 'string') return customStyle;

  // 1. **字符串转对象**
  if (target === 'object' && typeof customStyle === 'string') {
    const styleObj: Record<string, string> = {};
    customStyle
      .trim() // 去除首尾空格
      .split(';') // 按 `;` 分割
      .filter(Boolean) // 过滤掉空字符串
      .forEach((item) => {
        const [key, value] = item.split(':').map((s) => s.trim()); // 去除 key 和 value 的空格
        if (key) styleObj[key] = value;
      });
    return styleObj;
  }

  // 2. **对象转字符串**
  if (typeof customStyle === 'object') {
    return Object.entries(customStyle)
      .map(([key, value]) => `${key.replace(/([A-Z])/g, '-$1').toLowerCase()}:${value}`)
      .join(';') + ';';
  }

  return '';
}

/**
 * @description 进行延时，以达到可以简写代码的目的 比如: await uni.$u.sleep(20)将会阻塞20ms
 * @param {number} value 堵塞时间 单位ms 毫秒
 * @returns {Promise} 返回promise
 */
function sleep (value: number = 30): Promise<any> {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      resolve();
    }, value);
  });
}

/**
 * @description 通用工具类
 */
export default {
  deep,
  getUrlParams,
  queryParams,
  paramsToUrlSearch,
  // createQrcode,
  concatWebPic,
  merge,
  deepClone,
  deepMerge,
  analysisScene,
  compareVersion,
  random,
  setShare,
  formatDistance,
  formatMobile,
  pySegSort,
  pyFilter,
  toAsyncArray,
  toAsync,
  page,
  sys,
  guid,
  addUnit,
  addStyle,
  sleep
};
