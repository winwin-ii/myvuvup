<script setup>
// App.vue 只需要負責全域的導覽列框架與路由出口
</script>

<template>
  <div class="app-container">
    <!-- 頂部導覽列 -->
    <header class="app-header">
      <h1>企業級專案示範</h1>
      <nav class="nav-links">
        <RouterLink to="/">首頁</RouterLink>
        <RouterLink to="/products">熱門商品</RouterLink>
      </nav>
    </header>

    <!-- 路由渲染出口：根據網址動態顯示 HomeView 或 ProductListView -->
    <main class="app-main">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app-container { max-width: 900px; margin: 0 auto; font-family: sans-serif; }
.app-header { display: flex; justify-content: space-between; align-items: center; padding: 20px; background: #f8f9fa; border-bottom: 1px solid #ddd; margin-bottom: 20px; }
.app-header h1 { font-size: 1.2rem; margin: 0; color: #333; }
.nav-links a { margin-left: 16px; text-decoration: none; color: #42b883; font-weight: bold; }
.nav-links a.router-link-active { color: #35495e; text-decoration: underline; }
.app-main { padding: 0 10px; }
</style>
