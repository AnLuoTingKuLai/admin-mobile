import type { ShareOptions } from '@/types/share';

// 通用方法
export interface CommonUtils {
    // 版本号对比
    compareVersion: (v1: string, v2: string) => boolean;
    // 浅拷贝
    deep: (obj: any) => any;
    // 获取URL参数
    getUrlParams: (url: string) => object;
    // 对象转url参数
    queryParams: (data: any, isPrefix?: boolean, arrayFormat?: string) => string;
    // 参数转urlSearch
    paramsToUrlSearch: (params: any) => string;
    // 合并图片链接
    concatWebPic: (content: string) => string;
    // 合并对象
    merge: (target: any, source: any) => any;
    // 深度克隆
    deepClone: (obj: any, cache: WeakMap<object, any>) => any;
    // JS对象深度合并
    deepMerge: (target: any, source: any) => object | boolean ;
    // 小程序options.scene解码
    analysisScene: (options: any) => any;
    // 随机数
    random: (min: number, max: number) => number;
    // 设置页面分享
    setShare: (options?: ShareOptions) => void;
    // 格式化距离
    formatDistance: (distance: number) => string;
    // 格式化电话号码
    formatMobile: (num: string, type: string) => string;
    // 将数组通过 过滤方法进行分组
    pySegSort: (arr: Array<any>, getSortString: Function) => object | null;
    // 通过拼音进行过滤
    pyFilter: (arr: any[], filterStr: string, getPinyinString: (a: any) => any, getNameString: (arg0: any) => string | any[]) => Array<any> | null;
    // 转换成异步方法
    toAsync: (fn: (arg0: any) => void) => Function;
    // 转换成异步方法（数组格式）
    toAsyncArray: (names: any) => Promise<any>[];
    // 获取当前页面路径
    page: (names?: any) => string;
    // 获取当前页面路径
    // eslint-disable-next-line no-undef
    sys: () => UniApp.GetSystemInfoResult;
    // 随机UUID
    guid: (len?: number, firstU?: boolean, radix?: number) => string;
    // 添加单位，如果有rpx，upx，%，px等单位结尾或者值为auto，直接返回，否则加上px单位结尾
    addUnit: (value: string | number, unit?: string) => string;
    // 样式转换
    addStyle: (customStyle: string | Record<string, string>, target: 'object' | 'string') => string | Record<string, string>;
    // 样式转换
    sleep: (value: number) => Promise<any>;
}
