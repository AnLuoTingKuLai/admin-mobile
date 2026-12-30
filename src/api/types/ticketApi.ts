/**
 * 影票列表接口类型：首页卡片列表的请求参数与单条影票数据。
 */

/** 影票列表查询参数 */
export interface TicketListParams {
  // 页码，从 1 开始
  page?: number;
  // 每页条数
  pageSize?: number;
  // 搜索关键词，匹配影片名或影院地址
  keyword?: string;
}

/** 单条影票卡片数据 */
export interface TicketItem {
  // 影票 id，列表渲染 key
  id: number;
  // 影片名称
  movieName: string;
  // 影票场次时间
  ticketTime: string;
  // 影票价格，单位元
  ticketPrice: string;
  // 影院地址
  cinemaAddress: string;
  // 影票海报图，本地静态资源路径
  ticketImage: string;
}

/** 影票列表返回结构 */
export interface TicketListResult {
  // 当前页数据
  list: TicketItem[];
  // 符合条件的总条数
  total: number;
}
