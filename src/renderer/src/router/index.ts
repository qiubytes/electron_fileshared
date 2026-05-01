// src/renderer/src/router/index.ts
import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'

// 定义路由规则
const routes: RouteRecordRaw[] = [
  // 推荐使用路由懒加载，按需加载组件，提升应用启动速度
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue')
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/About.vue')
  }
]

const router = createRouter({
  // 关键点：使用 createWebHashHistory 而不是 createWebHistory
  history: createWebHashHistory(),
  routes
})

export default router