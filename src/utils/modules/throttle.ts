export interface ThrottleReturnValue {
    run: (...args: any[]) => void;
    cancel: () => void;
}

/**
 * 节流函数
 * @param {Function} func 需要节流执行的函数
 * @param {number} wait 最小执行间隔时间（默认 500ms）
 * @param {boolean} leading 是否立即执行（默认 true）
 * @param {boolean} trailing 是否在最后一次触发后再执行一次（默认 true）
 * @returns {ThrottleReturnValue}
 */
function throttle (
  func: (...args: any[]) => void,
  wait: number = 500,
  leading: boolean = true,
  trailing: boolean = true
): ThrottleReturnValue {
  let timeout: number | undefined;
  let lastExec = 0;

  function run (...args: any[]) {
    const now = Date.now();
    const remaining = wait - (now - lastExec);

    if (remaining <= 0) {
      if (timeout) {
        clearTimeout(timeout);
        timeout = undefined;
      }
      lastExec = now;
      func(...args);
    } else if (!timeout && trailing) {
      timeout = setTimeout(() => {
        lastExec = Date.now();
        timeout = undefined;
        func(...args);
      }, remaining);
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

export default throttle;
