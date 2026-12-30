import { useAccountStore } from '@/stores';

export const getChannelId = (): string => {
  const accountStore = useAccountStore();
  return accountStore.accountInfo.channel || getItem('CHANNEL');
};

export const getLocalStorageRealKey = (key: string) => {
  if (key === 'CHANNEL') {
    return `${key}`;
  } else {
    const channel = getChannelId();
    return `${channel}-${key}`;
  }
};

export const getItem = (key: string) => {
  const realKey = getLocalStorageRealKey(key);
  if (realKey === '-vuex') return '';
  console.warn(realKey);
  return uni.getStorageSync(realKey);
};

export const setItem = (key: string, state: any) => {
  const realKey = getLocalStorageRealKey(key);
  uni.setStorageSync(
    realKey,
    state
  );
};

export const remove = (key: string) => {
  const realKey = getLocalStorageRealKey(key);
  return uni.removeStorageSync(realKey);
};

export default {
  getItem,
  setItem,
  remove
};
