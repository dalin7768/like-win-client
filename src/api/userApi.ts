import { get, post } from '@/axios/index'
export default {
  /* 注册 */
  register: (data: RegisterForm) => {
    return post<RegisterResult>('https://vn-api.dg8888.xyz/api/auth/register', data)
  },

  /** 登录 */
  login: (data: LoginForm) => {
    return post<{ token: string }>('https://vn-api.dg8888.xyz/api/auth/token', data)
  },

  /** 通过登录token获取活动token */
  getActivityToken: (data: { token: string; currencyCode: 'VND' }) => {
    return post('https://www.bbbyyy.site/api/act/client/changeActivityToken')
  },

  /** 获取用户信息 */
  getUserInfo: () => {
    return get<UserInfo>('https://vn-api.dg8888.xyz/api/user')
  },

  /** 获取余额 */
  getBalance: () => {
    return get<{ balance: string; currency_code: string }>(
      'https://vn-api.dg8888.xyz/api/user/balance',
    )
  },
}

/**注册表单类型 */
export interface RegisterForm {
  /**密码 */
  password: string
  /**确认密码 */
  password_confirmation: string
  /**手机号 */
  phone_number: string
  /**推荐码 */
  ref: string
}
/**注册返回结果类型 */
export interface RegisterResult {
  /**用户ID */
  id: number
  /**用户名 */
  name: string
  /**VIP等级ID */
  vip_level_id: number
  /**VIP等级信息 */
  vip_level: {
    /**VIP等级ID */
    id: number
    /**VIP等级数值 */
    level: number
    /**VIP等级名称 */
    name: string
    /**升级所需值 */
    level_up_value: number
    /**升级奖励 */
    level_up_bonus: string
    /**创建时间 */
    created_at: string
    /**更新时间 */
    updated_at: string
  }
  /**头像URL */
  profile_photo_url: string
}
/**登录表单类型 */
export interface LoginForm {
  /**用户名 */
  username: string
  /**密码 */
  password: string
  /**记住我 */
  remember: boolean
}

/**用户信息类型 */
export interface UserInfo {
  /**用户ID */
  id: number
  /**名称 */
  name: string | null
  /**手机号 */
  phone_number: string
  /**用户名 */
  username: string
  /**上级ID */
  parent_id: number
  /**头像路径 */
  profile_photo_path: string
  /**余额 */
  balance: string
  /**货币代码 */
  currency_code: string
  /**VIP等级ID */
  vip_level_id: number
  /**VIP等级信息 */
  vip_level: {
    /**VIP等级ID */
    id: number
    /**VIP等级数值 */
    level: number
    /**VIP等级名称 */
    name: string
    /**升级所需值 */
    level_up_value: number
    /**升级奖励 */
    level_up_bonus: string
    /**创建时间 */
    created_at: string
    /**更新时间 */
    updated_at: string
  }
  /**头像URL */
  profile_photo_url: string
  /**最后登录时间 */
  last_login_at: string
  /**是否设置支付密码 */
  payment_password_set: boolean
  /**流水信息 */
  wager: {
    /**流水ID */
    id: number
    /**用户ID */
    user_id: number
    /**流水比例 */
    wager_percent: string
    /**目标 */
    target: string
    /**当前 */
    current: string
    /**创建时间 */
    created_at: string
    /**更新时间 */
    updated_at: string
  }
  /**是否测试用户 */
  is_test: number
}
