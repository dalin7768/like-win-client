import { get, post } from '@/axios/index'

export default {
  /**游戏大类型 */
  getGameTypeList: () => get<GameType[]>('https://vn-api.dg8888.xyz/api/categories'),
  /**根据大类id获取游戏运营商列表 */
  getGameProviderList: (category_id: number) =>
    get<GameProvider[]>('https://vn-api.dg8888.xyz/api/game-providers', { category_id }),
  /**获取游戏列表 */
  getGameList: (params: GameListParams) => get('https://vn-api.dg8888.xyz/api/games', params),
}

/**游戏大类型数据类型 */
export interface GameType {
  /**ID */
  id: number
  /**名称 */
  name: string
  /**别名 */
  slug: string
  /**排序 */
  sort: number
  /**状态 */
  status: string
  /**图片 */
  image: string | null
  /**图片URL */
  image_url: string
  /**翻译 */
  translations: any[]
  /**创建时间 */
  created_at: string
  /**更新时间 */
  updated_at: string
}

/**获取游戏列表参数类型 */
export interface GameListParams {
  /**页码 */
  page: number
  /**每页数量 */
  per_page: number
  /**游戏大类ID 0全部*/
  category_id: number
  /**游戏提供商ID */
  game_provider_id: number
  /**是否热门 */
  popular: number
}
/**游戏运营商类型 */
export interface GameProvider {
  /**ID */
  id: number
  /**名称 */
  name: string
  /**多语言翻译 */
  translations: Array<{
    /**名称 */
    name: string
    /**语言 */
    locale: string
  }> | null
  /**运营商代码 */
  code: string
  /**图片路径 */
  image: string
  /**封面图片路径 */
  cover_image_path: string | null
  /**排序 */
  sort: number
  /**状态 */
  status: string
  /**创建时间 */
  created_at: string
  /**更新时间 */
  updated_at: string
  /**图片完整URL */
  image_url: string
  /**封面图片完整URL */
  cover_image_url: string
}
