export const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/home/HomeView.vue'),
    meta: { title: '首頁' }
  },
  {
    path: '/products',
    name: 'products',
    // 路由懶加載 (Lazy Loading)，優化首屏載入速度
    component: () => import('@/views/products/ProductListView.vue'),
    meta: { title: '商品列表' }
  },
  {
    path: '/product/:id', // 動態路由參數
    name: 'product-detail',
    component: () => import('@/views/products/ProductDetailView.vue'),
    meta: { title: '商品詳情' }
  }
]
