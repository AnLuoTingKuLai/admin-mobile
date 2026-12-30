import { createSSRApp } from 'vue';
import App from './App.vue';
import pinia from '@/stores';
import route from '@/utils/modules/route';
import commonUtil from '@/utils/modules/commonUtils';
import logger from '@/utils/modules/logger';
import type { Mq } from '@/types/mq';
import Request from '@/utils/modules/luch-request/core/Request';
import uniTools from '@/utils/modules/uniTools';
import test from '@/utils/modules/test';
import { initApi } from '@/api/init';

// #ifdef H5
import '@/utils/modules/vConsole';
// #endif

const mq: Mq = {
  route,
  logger,
  http: new Request(),
  test,
  ...uniTools,
  ...commonUtil
};

uni.$mq = mq;
uni.$zp = {
  config: {
    'default-page-size': 10,
    'empty-view-text': '空空如也~~',
    'show-refresher-update-time': true
  }
};

export function createApp () {
  const app = createSSRApp(App);
  app.use(pinia);
  console.log('createApp');
  initApi();
  // 只在微信小程序 + 开发模式下启用
  return {
    app,
    pinia
  };
}
