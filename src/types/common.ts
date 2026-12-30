// 客户端信息
export interface AppConfig {
    // 客户端ID
    clientId?: string;
    // 客户端秘钥
    clientSecret?: string;
    // 上次访问的渠道id
    relChannelId?: string;
}
// 渠道信息
export interface BaseChannelInfo {
    // 活动跳转ID
    activePlatformAppid?: string;
    // 活动跳转平台类型
    activePlatformType?: string;
    // 特惠购票文案
    artificialMainTitle?: string;
    // 特惠购票提示
    artificialSubTitle?: string;
    // 快速购票文案
    automaticMainTitle?: string;
    // 快速购票提示
    automaticSubTitle?: string;
    // 卡券参考类型
    cardCouponReference?: string;
    // 渠道类型
    channelType?: string;
    // 客户端类型
    clientType?: string;
    // 出票成功文案
    completePaperwork?: string;
    // 客服电话
    customerServiceTelephone?: string;
    // 在线客服地址
    customerServiceUrl?: string;
    // 权益卡总价格
    equityCardCouponTotalPrice?: string;
    // 权益卡名称
    equityCardName?: string;
    // 权益卡优惠文案
    equitySellPoint?: string;
    // 收款类型 1 平台收款 2 渠道收款
    gatheringType?: string;
    // 是否拥有权益卡
    hasEquityCard?: string;
    // 是否分销
    isDistribution?: string;
    // 是否使用卡券
    isUseCardCoupon?: string;
    // 推广icon
    promotersImg?: string;
    // 购买须知
    purchaseNotes?: string;
    // 退改签服务须知
    rebookNotes?: string;
    // 退款文案
    refundPaperwork?: string;
    // 是否自购返佣
    returnCommissionState?: string;
    // 店铺名称
    shopName?: string;
    // 是否开启商城
    showMallServer?: string;
    // 展示推广图片
    showPromotersImg?: string;
    // 是否支持签到
    supportSign?: string;
    // 出票失败文案
    ticketFailPaperwork?: string;
    // 出票中文案
    ticketingPaperwork?: string;
    // 待付款文案
    waitPayPaperwork?: string;
    // 观影须知
    watchingNotes?: string;
}

export interface CommonState {
    time: Date;
    version: string;
    title?: string;
    tabbarList: any[];
    wxConfigInit: boolean;
}
