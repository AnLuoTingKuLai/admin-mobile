export interface EventManagers {
    // 添加事件监听
    addListener: (eventName: string | number, callBack: any, isOnceCB: boolean) => void;
    // 一次性事件监听
    once: (eventName: string | number, callBack: any) => void;
    // 事件触发
    emitEvent: (eventName: string | number, ...args: any[]) => void;
    // 移除监听事件
    removeListener: (eventName: string | number, callBack: any) => void;
    // 移除监听事件 removeListener 别名
    off: (eventName: string | number, callBack: any) => void;
    // 移除所有监听事件
    clearAllListener: (eventName: string | number) => void;
}
