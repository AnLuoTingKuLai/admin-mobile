import throttle from '@/utils/modules/throttle';
import { onUnmounted } from 'vue';

export function useThrottle (
  func: (...args: any[]) => void,
  wait: number = 500,
  leading: boolean = true,
  trailing: boolean = true
) {
  const { run, cancel } = throttle(func, wait, leading, trailing);

  onUnmounted(() => {
    cancel();
  });

  return run;
}
