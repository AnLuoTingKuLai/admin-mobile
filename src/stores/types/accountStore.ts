// 用户信息
import type { SystemInfo } from '@/types/system';

import type { UsernResult } from '@/api/types/commonApi';
export interface AccountInfo extends UsernResult {
}

// 登录请求信息
export interface LoginData {
    // 登录类型
    type?: number;
    // 小程序AppId
    appId?: string;
    // needShort
    needShort?: number;
    // 推广ID
    promotersId?: string;
    // 小程序授权code
    code?: string;
    // 授权方式
    scopes?: string;
    // 手机号授权加密信息
    phoneEncryptedData?: string;
    // 手机号授权偏移量
    phoneIv?: string;
    // 手机号
    phone?: string;
}
// 登录返回信息
export interface LoginInfo {
    // 过期时间
    expire: string;
    // 用户凭证
    token: string;
    // 用户信息
    info: AccountInfo;
}

// 获取短信验证码请求信息
export interface MsgCodeData {
    // 手机号
    phone: string;
    // 短信模版id
    template?: string;
}

// 获取短信验证码返回信息
export interface MsgCodeInfo {
    // 有效时间
    expire: string;
}

// pinia 用户信息
export interface AccountState {
    accountInfo: AccountInfo;
    token?: string;
    backPagePath?:string;
}
