export interface DebounceReturnValue {
  run: (...args: any[]) => void;
  cancel: () => void;
}

/**
 * @description 防抖函数
 * @param {Function} func 要执行的回调函数
 * @param {Number} wait 延时的时间（默认 500ms）
 * @param {Boolean} immediate 是否立即执行
 * @return {DebounceReturnValue} 返回一个可执行的防抖方法
 */
function debounce (
  func: (...args: any[]) => void,
  wait: number = 500,
  immediate: boolean = false
): DebounceReturnValue {
  let timeout: number | undefined;

  function run (...args: any[]) {
    if (timeout) clearTimeout(timeout);

    if (immediate) {
      const callNow = !timeout;
      timeout = setTimeout(() => {
        timeout = undefined;
      }, wait);
      if (callNow) func(...args);
    } else {
      timeout = setTimeout(() => {
        func(...args);
      }, wait);
    }
  }

  function cancel () {
    if (timeout) {
      clearTimeout(timeout);
      timeout = undefined;
    }
  }

  return { run, cancel };
}

export default debounce;
