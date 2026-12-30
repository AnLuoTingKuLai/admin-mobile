import { defineStore } from 'pinia';
import type { AccountState, AccountInfo, LoginInfo } from '../types/accountStore';
import type { SystemInfo } from '@/types/system';

// #ifdef H5
import vConsole from 'vconsole';
// #endif

const currentPage = (): string => {
  const pages = getCurrentPages();
  const currentPage = pages[pages.length - 1];
  return currentPage?.route || '';
};

const accountInfoInit:AccountInfo = {
  id: undefined,
  mobile: undefined,
};
export const accountStore = defineStore('account', {
  state: (): AccountState => ({
    accountInfo: { ...accountInfoInit },
    token: undefined,
    backPagePath: '',
  }),

  getters: {},

  actions: {
    /**
     * @description 初始化 重置用户信息
     */
    init () {
      this.accountInfo = { ...accountInfoInit };
      this.token = undefined;
    },
    /**
     * @description 设置token
     * @param {string} token
     */
    setToken (token: string) {
      this.token = token;
    },
    /**
     * @description 设置用户信息
     * @param {AccountInfo} accountInfo 用户信息
     */
    setAccountInfo (accountInfo: AccountInfo) {
      this.accountInfo = { ...accountInfoInit, ...accountInfo };
    },
    /**
     * @description 清除登录信息
     */
    clearLoginData () {
      this.init();
    },

    /**
     * @description 退出登录
     * @param {Boolean} isShowModal 是否使用Modal弹窗确认退出
     */
    logout (isShowModal: boolean = false) {
      if (isShowModal) {
        uni.$mq.showModal({ content: '是否退出登录?' }).then(() => {
          this.init();
          uni.reLaunch({ url: '/pages/home/homePage' });
        });
      } else {
        this.init();
        uni.reLaunch({ url: '/pages/home/homePage' });
      }
    },
    /**
     * @description 更新用户数据到全局 更新token
     * @param {LoginInfo} res 登录新消息
     */
    saveLogin (res: LoginInfo) {
      this.setAccountInfo(res.info);
      this.setToken(res.token);
    },
    /**
     * @description 设置登录页面跳转的页面
     * @param path  登录后跳转的页面路径
     */
    setBackPagePath (path:string = '') {
      const _path = currentPage();
      this.backPagePath = path || _path;
      console.log('setBackPagePath==== ', `path:${path}`, `_path:${_path}`);
    },
  },
  persist: {
    paths: ['accountInfo', 'token', 'backPagePath',]
  }
});

export default accountStore;
