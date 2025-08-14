import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import basicSsl from '@vitejs/plugin-basic-ssl'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    AutoImport({
      resolvers: [ElementPlusResolver()],
      imports: ['vue', 'vue-router', 'pinia', '@vueuse/core'],
      dirs: ['src/api/*.ts', 'src/stores/*.ts'], // 自动导入 api 文件夹下的所有模块
    }),
    Components({
      resolvers: [ElementPlusResolver()],
      dirs: ['src/components'], // 自动导入 components 文件夹下的所有组件
    }),
    basicSsl(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: '0.0.0.0',
    https: {}, // 启用 https
  },
  css: {
    preprocessorOptions: {
      sass: {
        additionalData: `@use "@/styles/common.sass" as com;`,
      },
    },
  },
})
