import debounce from '@/utils/modules/debounce';
import { onUnmounted } from 'vue';

export function useDebounce (
  func: (...args: any[]) => void,
  wait: number = 500,
  immediate: boolean = false
) {
  const { run, cancel } = debounce(func, wait, immediate);

  onUnmounted(() => {
    cancel();
  });

  return run;
}
