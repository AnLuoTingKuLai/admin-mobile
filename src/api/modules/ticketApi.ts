/**
 * 影票列表接口：首页卡片数据来源。
 * 当前后端尚未提供真实列表接口，getList 先返回本地 mock，后续再改为真实请求。
 */
import type { TicketItem, TicketListParams, TicketListResult } from '../types/ticketApi';

// 首页影票 mock，字段与卡片展示一一对应
const TICKET_MOCK_LIST: TicketItem[] = [
  {
    id: 1,
    movieName: '流浪地球3',
    ticketTime: '2026-12-30 19:30',
    ticketPrice: '45.00',
    cinemaAddress: '朝阳区建国路 88 号万达影城',
    ticketImage: '/static/common/image1.png'
  },
  {
    id: 2,
    movieName: '哪吒之魔童闹海',
    ticketTime: '2026-12-30 20:10',
    ticketPrice: '39.90',
    cinemaAddress: '海淀区中关村大街 15 号金逸影城',
    ticketImage: '/static/common/image1.png'
  },
  {
    id: 3,
    movieName: '唐人街探案4',
    ticketTime: '2026-12-31 14:00',
    ticketPrice: '42.00',
    cinemaAddress: '东城区王府井大街 138 号首都电影院',
    ticketImage: '/static/common/image1.png'
  },
  {
    id: 4,
    movieName: '封神第二部',
    ticketTime: '2026-12-31 18:40',
    ticketPrice: '49.90',
    cinemaAddress: '西城区西单北大街 120 号横店电影城',
    ticketImage: '/static/common/image1.png'
  },
  {
    id: 5,
    movieName: '热辣滚烫2',
    ticketTime: '2027-01-01 16:20',
    ticketPrice: '36.50',
    cinemaAddress: '丰台区丰台路口 168 号博纳国际影城',
    ticketImage: '/static/common/image1.png'
  },
  {
    id: 6,
    movieName: '熊出没·重启未来',
    ticketTime: '2027-01-01 10:00',
    ticketPrice: '32.00',
    cinemaAddress: '通州区新华大街 58 号大地影院',
    ticketImage: '/static/common/image1.png'
  },
  {
    id: 7,
    movieName: '飞驰人生3',
    ticketTime: '2027-01-02 21:15',
    ticketPrice: '41.00',
    cinemaAddress: '昌平区回龙观西大街 111 号 CGV 影城',
    ticketImage: '/static/common/image1.png'
  },
  {
    id: 8,
    movieName: '志愿军：存亡之战',
    ticketTime: '2027-01-02 13:30',
    ticketPrice: '38.00',
    cinemaAddress: '石景山区石景山路 68 号万达影城',
    ticketImage: '/static/common/image1.png'
  },
  {
    id: 9,
    movieName: '射雕英雄传：侠之大者',
    ticketTime: '2027-01-03 19:00',
    ticketPrice: '44.00',
    cinemaAddress: '大兴区西红门路 26 号耀莱成龙影城',
    ticketImage: '/static/common/image1.png'
  },
  {
    id: 10,
    movieName: '蛟龙行动',
    ticketTime: '2027-01-03 15:45',
    ticketPrice: '40.00',
    cinemaAddress: '顺义区新顺南大街 18 号博纳影城',
    ticketImage: '/static/common/image1.png'
  },
  {
    id: 11,
    movieName: '误杀3',
    ticketTime: '2027-01-04 20:30',
    ticketPrice: '37.50',
    cinemaAddress: '房山区良乡大学城 9 号大地影院',
    ticketImage: '/static/common/image1.png'
  },
  {
    id: 12,
    movieName: '小小的我',
    ticketTime: '2027-01-04 11:20',
    ticketPrice: '35.00',
    cinemaAddress: '门头沟区新桥大街 66 号中影国际影城',
    ticketImage: '/static/common/image1.png'
  }
];

/**
 * 获取首页影票列表。
 * @param params 分页与搜索关键词
 * @returns 当前页列表和总条数
 */
const getList = (params: TicketListParams = {}): Promise<TicketListResult> => {
  // 页码缺省按第一页处理
  const page = params.page || 1;
  // 每页条数与首页 z-paging 默认分页保持一致
  const pageSize = params.pageSize || 10;
  // 去掉首尾空格后再做本地过滤
  const keyword = (params.keyword || '').trim();

  // 有关键词时按影片名或影院地址模糊匹配
  const filteredList = keyword
    ? TICKET_MOCK_LIST.filter((ticketItem) => {
      return ticketItem.movieName.includes(keyword) || ticketItem.cinemaAddress.includes(keyword);
    })
    : TICKET_MOCK_LIST;

  const startIndex = (page - 1) * pageSize;
  return Promise.resolve({
    list: filteredList.slice(startIndex, startIndex + pageSize),
    total: filteredList.length
  });
};

export default {
  getList
};
