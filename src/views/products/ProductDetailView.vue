<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { productApi } from '@/api/productApi'

const route = useRoute()
const router = useRouter()

const product = ref(null)
const isLoading = ref(true)
const productId = route.params.id

onMounted(async () => {
  try {
    product.value = await productApi.getProductById(productId)
  } catch (err) {
    console.error('取得單一商品細節失敗:', err)
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div class="detail-container">
    <button class="btn-back" @click="router.push('/products')">⬅️ 返回商品列表</button>

    <div v-if="isLoading" class="loading">載入商品細節中...</div>

    <div v-else-if="product" class="detail-card">
      <img :src="product.image || product.imageUrl" :alt="product.title" class="detail-img" />
      <div class="detail-info">
        <h2>{{ product.title || product.name }}</h2>
        <p class="category">分類：{{ product.category }}</p>
        <p class="desc">{{ product.description }}</p>
        <h3 class="price">${{ product.price }}</h3>
      </div>
    </div>

    <div v-else class="error">找不到該商品。</div>
  </div>
</template>

<style scoped>
.detail-container { max-width: 700px; margin: 20px auto; padding: 20px; font-family: sans-serif; }
.btn-back { background: #eee; border: 1px solid #ccc; padding: 8px 16px; border-radius: 4px; cursor: pointer; margin-bottom: 20px; }
.detail-card { display: flex; gap: 24px; border: 1px solid #e0e0e0; padding: 24px; border-radius: 8px; }
.detail-img { width: 200px; height: 200px; object-fit: contain; }
.detail-info { flex: 1; }
.category { color: #888; font-size: 0.9rem; text-transform: uppercase; }
.desc { color: #555; line-height: 1.5; margin: 12px 0; }
.price { color: #e4393c; font-size: 1.5rem; }
.loading, .error { text-align: center; padding: 40px; color: #666; }
</style>
