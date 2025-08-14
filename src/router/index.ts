import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const PC_Routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'pc',
    component: () => import('../layout/PCLayout.vue'),
    children: [
      {
        path: '/',
        name: 'games',
        component: () => import('../layout/PCParts/games.vue'),
        children: [
          {
            path: '/home',
            name: 'home',
            component: () => import('../views/PCHome/index.vue'),
          },
        ],
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: PC_Routes,
})

export default router
