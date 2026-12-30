export interface Logger {
    // 普通日志
    log: (...args: any[]) => void;
    // debug日志
    debug: (...args: any[]) => void;
    // 普通日志
    info: (...args: any[]) => void;
    // 警告日志
    warn: (...args: any[]) => void;
    // 错误日志
    error: (...args: any[]) => void;
    // 日志分组起始
    group: (...args: any[]) => void;
    // 日志分组结束
    groupEnd: (...args: any[]) => void;
    // 设置微信过滤消息
    setFilterMsg: (...args: any[]) => void;
    // 添加微信过滤消息
    addFilterMsg: (...args: any[]) => void;
}
