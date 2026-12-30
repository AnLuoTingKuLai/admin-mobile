import { useAccountStore } from '@/stores';

export const getChannelId = (): string => {
  const accountStore = useAccountStore();
  return accountStore.getChannelId || getItem('CHANNEL_ID');
};

export const getLocalStorageRealKey = (key: string) => {
  if (key === 'CHANNEL_ID') {
    return `${key}`;
  } else {
    const channelId = getChannelId();
    return `${channelId}-${key}`;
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
