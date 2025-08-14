<template>
  <div class="game">
    <img
      class="background"
      src="https://qk3x72.katawee.net/system-requirement/Web.PortalNew/TF135-01/a1bf523e7b/images/71428e461503d3555cf95e84924ae50f.jpg"
    />
    <div class="listContainer">
      <div class="gameColumn">
        <span>热门游戏</span>
        <div></div>
      </div>
      <div class="altogetherList"></div>
    </div>
    <router-view></router-view>
  </div>
</template>

<script setup lang="ts"></script>

<style lang="sass" scoped>
.game
    width: 100%
    min-height: 100px
    background: var(--bg-color-minor)
    .background
      width: 100%
      height: 300px
      object-fit: cover
    .listContainer
</style>
