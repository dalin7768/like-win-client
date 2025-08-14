import { get, post } from '@/axios/index'

/**获取系统配置 */
export default {
  getSystemConfig() {
    return get<ConfigSetting>('https://vn-api.dg8888.xyz/api/settings')
  },
  /**获取活动列表 */
  getActivityList() {
    return post<ActivityItem[]>('https://www.bbbyyy.site/api/act/client/activity/all')
  },
}

/**系统配置类型 */
export interface ConfigSetting {
  /**通用设置 */
  general: {
    /**货币代码 */
    currency_code: string
    /**时区 */
    timezone: string
    /**应用标题 */
    app_title: string
    /**应用logo */
    app_logo: string
    /**跑马灯内容 */
    marquee: string
    /**客服链接 */
    customer_service_link: string
    /**Line链接 */
    line_link: string
    /**注册奖励 */
    registered_bonus: number
  }
  /**充值设置 */
  deposit: {
    /**充值选项 */
    options: Array<{
      /**汇率 */
      rate: number
      /**数值 */
      value: number
    }>
    /**最小充值金额 */
    min_amount: number
    /**首充赠送比例 */
    gift_rate_first_time: number
    /**充值赠送比例 */
    gift_rate: number
  }
  /**提现设置 */
  withdrawal: {
    /**固定手续费 */
    fee_fixed: number
    /**手续费比例 */
    fee_rate: number
    /**最小提现金额 */
    min_amount: number
    /**流水比例 */
    turnover_rate: number
    /**投注比例 */
    wager_percent: number
    /**是否启用每日限制 */
    daily_limit_enabled: boolean
    /**每日最大次数 */
    daily_max_times: number
    /**是否要求整数 */
    require_integer: boolean
    /**防止多笔待处理 */
    prevent_multiple_pending: boolean
    /**允许无流水提现 */
    allow_without_turnover: boolean
  }
  /**充值相关设置 */
  topup: {
    /**充值选项 */
    options: Array<{
      /**汇率 */
      rate: number
      /**数值 */
      value: number
    }>
    /**最小充值金额 */
    min_amount: number
    /**首充赠送比例 */
    gift_rate_first_time: number
    /**充值赠送比例 */
    gift_rate: number
  }
  /**提现相关设置 */
  withdraw: {
    /**玩家最小提现金额 */
    min_amount_for_player: number
    /**合伙人最小提现金额 */
    min_amount_for_partner: number
    /**固定手续费 */
    fee_fixed: number
    /**手续费比例 */
    fee_rate: number
    /**投注总额 */
    bet_total: number
    /**充值总额 */
    topped_up_total: number
    /**推荐用户数 */
    referred_users_count: number
    /**已充值推荐用户数 */
    referred_users_paid_count: number
    /**收益 */
    earnings: number
    /**禁止同名 */
    no_same_name: boolean
    /**禁止同手机号 */
    no_same_phone_number: boolean
    /**投注倍数 */
    bets_multiplier: number
  }
  /**推荐设置 */
  referral: {
    /**推荐奖励 */
    bonus: number
    /**充值推荐奖励 */
    topped_up_bonus: number
    /**充值推荐奖励比例 */
    topped_up_bonus_rate: number
  }
}

/**活动列表项类型 */
export interface ActivityItem {
  /**活动ID */
  id: number
  /**活动名称 */
  activityName: string
  /**活动类型 */
  activityType: string
  /**活动描述内容 */
  activityDescContent: string
  /**活动多语言 */
  activityI18ns: any
  /**活动banner地址 */
  bannerUrl: string
  /**展示样式 */
  displayStyle: number
  /**开始时间 */
  startTime: string
  /**结束时间 */
  endTime: string
  /**规则描述内容 */
  ruleDescContent: string
  /**是否显示banner */
  showBanner: boolean
  /**是否首页显示 */
  showHome: boolean
  /**是否显示时间 */
  showTime: boolean
}
