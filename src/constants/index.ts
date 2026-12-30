import { createLabelMapper } from './mapperFactory';

interface MapOption {
    key: number | string;
    name: string;
    desc?:string;
    color?: string
}

export const ORDER_INFO_STATUS:readonly MapOption[] = [
  { key: 0, name: '等待支付' },
  { key: 1, name: '支付成功' },
  { key: 2, name: '取消支付' }
] as const;

export const orderInfoStatusTypeMapper = createLabelMapper(ORDER_INFO_STATUS);
