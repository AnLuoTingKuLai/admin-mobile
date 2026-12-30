import { computed } from 'vue';
import { useAccountStore } from '@/stores';

import { APP_PROJECT_STATIC } from '@/config/index';
import commonApi from '@/api/modules/commonApi';
import type {
  LoginParams,
  UsernParams,
  UsernResult,
  GetUserWxCodeParams
} from '@/api/types/commonApi';

export function useLogin () {
  const accountStore = useAccountStore();

  const currentPage = computed(() => {
    const pages = getCurrentPages(); // 获取页面栈
    const currentPage = pages[pages.length - 1]; // 获取当前页面的实例对象
    let path = currentPage.route; // 获取当前页面的路径
    path = `/${path}`;
    return path;
  });

  const userIsLogin = computed(() => {
    return accountStore.getIsLogin;
  });

  // 用户登录
  const onLoginFn = ({ pagePath }:{pagePath:string} = { pagePath: '' }) => {
    onGoMobileLoginHandle({ pagePath: currentPage.value }); // 调用 H5 的登录逻辑
  };

  const onGoMobileLoginHandle = ({ pagePath }:{pagePath:string} = { pagePath: '' }) => {
    const path = pagePath || '';
    accountStore.setBackPagePath(path);
    // 跳转到登录页面;
    uni.$mq.route({
      url: '/packageCommon/pages/login/loginPage'
    });
  };

  const phoneLoginHandle = async (params:LoginParams) => {
    await loginRequest(params);
    // #ifdef H5
    await userWxAuthFn();
    // #endif
    const loginPage = '/packageCommon/pages/login/loginPage';
    const homePage = '/pages/home/homePage';
    if (accountStore.backPagePath) {
      let _backPagePath = accountStore.backPagePath || '';
      // 如果返回页是登录 那么就返回首页
      if (_backPagePath === loginPage) {
        _backPagePath = homePage;
      }
      goPageHandle(_backPagePath);
    } else {
      if (currentPage.value === 'loginPage') {
        window.location.href = homePage;
      }
    }
  };
  // 微信授权登录
  const onWxAutoLoginHandle = async () => {
    uni.login({
      provider: 'weixin',
      success: async (res) => {
        if (res.code) {
          const wxCode = res.code;
          const params = {
            loginType: 2,
            device: 'applet',
            miniCode: wxCode
          } as LoginParams;
          await loginRequest(params);
        }
      },
      fail (err) {
        console.error('uni.login 调用失败', err);
      }
    });
  };
  // 微信获取手机号
  const onWxLoginFn = async (e) => {
    const { encryptedData, iv, errMsg } = e.detail;
    if (errMsg === 'getPhoneNumber:ok') {
    // 调用后端解密接口
      await uni.login().then(async codeRes => {
        const wxCode = codeRes.code;
        console.log('onWxLoginFn wxCode', wxCode);
        const params = {
          loginType: 2,
          device: 'applet',
          miniCode: wxCode,
          encryptedData,
          iv
        } as LoginParams;
        console.log('onWxLoginFn params', params);

        return await loginRequest(params);
      });
    } else {
      uni.showToast({ title: '您取消了授权', icon: 'none' });
    }
  };

  // 登录
  const loginRequest = async (params:LoginParams) => {
    const res = await commonApi.login({
      mobile: params.mobile,
      code: params.code,
      device: params.device,
      loginType: params.loginType,
      miniCode: params.miniCode,
      encryptedData: params.encryptedData,
      iv: params.iv
    });
    // 设置toekn
    accountStore.setToken(res as string);
    //  获取用户信息
    await getUserInfo();
    // 微信授权

    return res;
  };

  const userWxAuthFn = async () => {
    const host = `${window.location.origin}${APP_PROJECT_STATIC}`;
    const _backPagePath = accountStore.backPagePath || '/';
    const _activityId = accountStore.activityId as number;
    const _channelId = accountStore.channel as number;
    let url = `${host}/${_backPagePath}?activityId=${_activityId}&channel=${_channelId}`;
    url = url.replace(/([^:])\/\/+/g, '$1/');
    const wxParams:GetUserWxCodeParams = {
      url: encodeURIComponent(url),
      activityId: _activityId,
      channel: _channelId
    };
    const res = await commonApi.getCode(wxParams);

    window.location.href = res;
    return res;
  };

  // 获取用户信息
  const getUserInfo = async (params:UsernParams = {}) => {
    const res:UsernResult = await commonApi.userInfo(params);
    if (res.id) {
      accountStore.setAccountInfo(res);
    }
    accountStore.setAccountInfo(res);
  };

  const goPageHandle = async (pagePath:string) => {
    try {
      await uni.$mq.route({
        type: 'switchTab',
        url: pagePath
      });
    } catch (err) {
      uni.$mq.route({
        type: 'redirectTo',
        url: pagePath
      });
    }
  };

  const onLogoutFn = async () => {
    // 用户登出
    await commonApi.logout();
    //  清空用户信息
    accountStore.clearLoginData();
  };

  return {
    userIsLogin,
    onLoginFn,
    phoneLoginHandle,
    onWxLoginFn,
    onWxAutoLoginHandle,
    onLogoutFn,
    getUserInfo
  };
}
