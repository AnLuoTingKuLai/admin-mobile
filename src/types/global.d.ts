import type { Uni as _Uni } from '@dcloudio/types';
import { Mq } from '@/types/mq';

declare global {
    /**
     *拓展全局变量Uni
     */
        // eslint-disable-next-line no-unused-vars
    interface Uni extends _Uni {
        // 自定义扩展方法
        $mq: Mq,
    }
}
