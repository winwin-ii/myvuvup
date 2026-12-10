// import { createRouter, createWebHistory } from 'vue-router'

// const router = createRouter({
//   history: createWebHistory(import.meta.env.BASE_URL),
//   routes: [],
// })

// export default router

//-----------------------------
import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes'

const router = createRouter({
  history: createWebHistory(),
  // history: createWebHistory(import.meta.env.BASE_URL),

  routes,
  scrollBehavior() {
    return { top: 0 } // 切換路由時自動滾動至頂部
  }
})

// 全域導航守衛：動態變更網頁標題
router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = `${to.meta.title} | 企業級梯骰專案`
  }
  next()
})

export default router

