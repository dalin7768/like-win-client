export const useCommonStore = defineStore('common', () => {
  /**游戏类型列表 */
  const gameTypeList = ref<GameType[]>([])
  const gameTypeListPromise = gameApi.getGameTypeList()
  gameTypeListPromise.then((res) => {
    gameTypeList.value = res.data
    res.data?.forEach(async (item) => {
      /**通过游戏类型获取运营商列表 */
      const res = await gameApi.getGameProviderList(item.id)
      console.log('🚀 ~ res:', res)
      operatorMap.value[item.name] = res.data
    })
  })
  async function getGameTypeListAsync() {
    if (!gameTypeList.value.length) await gameTypeListPromise
    else return Promise.resolve(gameTypeList.value)
  }

  /**运营商列表 */
  const operatorMap = ref<Record<string, GameProvider[]>>({})

  return {
    getGameTypeListAsync,
    gameTypeList,
    operatorMap,
  }
})
