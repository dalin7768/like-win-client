<template>
  <div class="aside">
    <img class="image" />
    <div class="rowBox">
      <div class="button">登录</div>
      <div class="button">注册</div>
    </div>
    <div class="rowBox">
      <div class="cell">
        <img class="icon" />
        <span>活动</span>
      </div>
    </div>
    <div class="rowBox">
      <div class="cell" v-for="item of Object.entries(commonStore.operatorMap)">
        <img />
        <el-popover class="box-item" trigger="click" placement="left-start">
          <template #reference>
            <div class="operatorTitle">{{ item[0] }}</div>
          </template>
          <tempalte #default>
            <div class="operatorContainer">
              <div v-for="subItem of item[1]">
                <div class="cell">
                  <img class="icon" :src="subItem.image_url" />
                  <span>{{ subItem.name }}</span>
                </div>
              </div>
            </div>
          </tempalte>
        </el-popover>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ElButton } from 'element-plus'

const commonStore = useCommonStore()
</script>

<style lang="sass" scoped>
.aside
  width: 200px
  height: 100vh
  position: fixed
  top: 0
  left:0
  background: var(--bg-color-major)
  padding: 16px
  @extend .flex-col
  gap:20px
  z-index: 999
  &:after
    content:' '
    display: block
    width: 40px
    height:120px
    position: absolute
    right:-40px
    top: calc(50% - 60px)
    background: var(--bg-color-major)
    cursor: pointer
.rowBox
  @extend .flex-col
  gap:10px
  background: var(--fg-color-major)
  padding: 10px
  border-radius: 2px
  .button
    width: 100%
    @include com.button(20px)
.cell
    width: 100%
    @extend .flex-row
    gap:6px
    cursor: pointer
.icon
  height: 24px
  object-fit: contain

.operatorTitle
  color: var(--text-color-minor)
  width: 100%
  padding: 10px
.operatorContainer
  min-width: 300px
  @include com.grid(4,10px)
  border: 2px solid var(--bg-color-major)
  padding: 10px
</style>
