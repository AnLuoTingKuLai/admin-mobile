import { defineStore } from 'pinia';
import type { CommonState } from '../types/commonStore';

const commonStore = defineStore('common', {
  state: (): CommonState => ({
    version: '1.0.0',
    title: '',
    time: new Date(),
    tabbarList: [],
    wxConfigInit: false
  }),

  getters: {
  },

  actions: {
    init () {
    },
    setTime (time?: any) {
      this.time = time;
    },
    setTitle (title?: string) {
      this.title = title;
    },
    setWxConfigInit (wxConfigInit: boolean) {
      this.wxConfigInit = wxConfigInit;
    }
  },

  persist: true
});

export default commonStore;
