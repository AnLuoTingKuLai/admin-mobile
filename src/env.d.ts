/// <reference types="vite/client" />
declare module '*.vue' {
  import { DefineComponent } from 'vue';
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/ban-types
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

// 微信自定义方法
// eslint-disable-next-line no-unused-vars
declare const wx : any;
// 支付宝自定义方法
// eslint-disable-next-line no-unused-vars
declare const my : any;
// 头条自定义方法
// eslint-disable-next-line no-unused-vars
declare const tt : any;
