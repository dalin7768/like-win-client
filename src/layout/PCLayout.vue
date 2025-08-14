<template>
  <div class="PCLayout">
    <the-aside />
    <router-view></router-view>
  </div>
</template>

<script setup lang="ts">
import theAside from './PCParts/aside.vue'
</script>

<style lang="sass" scoped>
.PCLayout
  @extend .flex-col;
</style>
