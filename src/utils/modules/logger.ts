import { IS_PRO } from '@/config';

// 上报打印日志到微信开发平台
const log: any = uni.getRealtimeLogManager ? uni.getRealtimeLogManager() : null;
const environment = !IS_PRO ? '[正式]' : '[测试]';

const extendLog = (key: any) => {
  const special = ['setFilterMsg', 'addFilterMsg'];
  return function (...args: any[]) {
    // 打印到本地控制台
    // @ts-ignore
    IS_PRO && console[key] && console[key](...[environment, ...args]);
    // 打印的微信开发者平台日志
    if (!log || !log[key]) return;
    // 特殊处理
    if (special.indexOf(key) !== -1) {
      if (typeof arguments[0] !== 'string') {
        return;
      }
      log[key].apply(log, arguments[0]);
      return;
    }
    // eslint-disable-next-line no-useless-call
    log[key].apply(log, [environment, ...arguments]);
  };
};
/**
 * @description 日志
 */
export default {
  log: extendLog('log'),
  debug: extendLog('debug'),
  info: extendLog('info'),
  warn: extendLog('warn'),
  error: extendLog('error'),
  group: extendLog('group'),
  groupEnd: extendLog('groupEnd'),
  setFilterMsg: extendLog('setFilterMsg'),
  addFilterMsg: extendLog('addFilterMsg')
};
