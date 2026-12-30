import { createPinia } from 'pinia';
import { createPersistedState } from 'pinia-plugin-persistedstate';
import useCommonStore from './modules/common';
import useAccountStore from './modules/account';
import useMapLocationInfo from './modules/mapLocationInfo';
import useLocationStore from './modules/location';
import localStorageUtil from './localStorageUtil';

// import useTabBarStore from './modules/tab-bar';
// 引入持久化插件

// 所有需要使用到pinia的地方都引用这一个实例，如果在main中初始化则在vue根组件外无法使用。
const pinia = createPinia();
// pinia使用
pinia.use(createPersistedState({
  storage: localStorageUtil,
  debug: true
}));

const initAllStores = async () => {
  // 动态导入所有 ./modules/*.ts 或 .js 文件
  const modules = import.meta.glob('./modules/*.ts', { eager: true });
  for (const path in modules) {
    const module = modules[path];
    if (!module?.default) continue; // 排除无 default export 的模块

    const useStore = module?.default;
    if (typeof useStore !== 'function') continue;
    const storeInstance = useStore();
    if (typeof storeInstance.init === 'function') {
      await storeInstance.init(); // 支持异步
    }
  }
};

// 也可以按需导出
export {
  useCommonStore,
  useAccountStore,
  useLocationStore,
  useMapLocationInfo,
  initAllStores
};

export default pinia;
