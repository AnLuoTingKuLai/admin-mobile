import vConsole from 'vconsole';
import { IS_PRO } from '@/config';
// eslint-disable-next-line new-cap
if (IS_PRO) {
  // eslint-disable-next-line new-cap
  uni.$vConsole = new vConsole();
}
