// 短信验证码请求体
export interface SMSCodeParams {
    // 手机号
    phone?: string;
}
// 短信验证码请求体
export interface SMSCodeResult {
    // 有效时间
    expire?: string;
}
// 登录
export interface LoginParams {
    // 手机号
    mobile?: string;
    // 验证码
    code?: string;
    // 设备 wap-h5 applet-小程序
    device?: 'wap' | 'applet';
    // 登录方式 1-验证码登录 2-小程序授权获取手机号登录
    loginType?: 1| 2;
    // 微信加密手机code
    encryptedData?: string;
    // 微信加密手机解码code
    iv?: string;
    // 小程序code
    miniCode?: string
}

// 短信验证码请求体
export interface LoginResult {
    // 有效时间
    expire?: string;
}

// 用户信息
export interface UsernParams {}
// 信息返回
export interface UsernResult {
  id?:number;
  mobile?: number;
  realName?: string;
  idCard?: string;
  lastLoginTime?:string;
  createTime?: string;
  updateTime?: string;
  openId?: string;
  miniOpenId?: string;
  ownChannel?: string;
  device?: 'wap' | 'applet'
}

export interface GetAddressParams {
    // 纬度
    latitude?: string;
    // 经度
    longitude?: string;
}

// 用户信息
export interface GetUserWxCodeParams {
  url: string
  activityId?: number;
  channel?: number;
}
// 信息返回
export interface GetUserWxCodeResult {}
