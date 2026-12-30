import { apiGet, apiPost } from '../init';
import type {
  LoginParams, LoginResult, GetAddressParams, UsernParams, UsernResult, GetUserWxCodeParams,
  GetUserWxCodeResult
} from '../types/commonApi';

export default {
  /** 获取短信验证码 */
  getSMSCode (phone: string): Promise<any> {
    return apiGet(`/c/api/sms/send/${phone}`, {});
  },
  /** 登录 */
  login (params: LoginParams): Promise<LoginResult> {
    return apiPost('/c/api/user/login', params);
  },
  /** 登出 */
  logout (): Promise<LoginResult> {
    return apiGet('/c/api/user/logout', {});
  },
  /** 获取用户信息 */
  userInfo (params: UsernParams): Promise<UsernResult> {
    return apiGet('/c/api/user/info', params);
  },
  /** 腾讯地图地理逆编码 */
  geocoder (params: GetAddressParams): Promise<any> {
    return apiPost('/c/api/map/address', params);
  },

  /** 获取code跳转 */
  getCode (params:GetUserWxCodeParams): Promise<any> {
    return apiGet(`/c/api/user/code?url=${params.url}`, {});
  },
  /** 通过code换取openId */
  getOpenIdByCode (code: string): Promise<any> {
    return apiGet(`/c/api/user/wx?code=${code}`, {});
  },

  /** 获取wxConfig配置 */
  getWxConfig (url: string): Promise<any> {
    return apiGet('/c/api/user/wx/config', { url });
  }
};
