<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { productApi } from '@/api/productApi'

const router = useRouter()
const products = ref([])
const isLoading = ref(true)
const errorMessage = ref('')

const fetchProducts = async () => {
  isLoading.value = true
  errorMessage.value = ''
  try {
    products.value = await productApi.getProducts()
    console.log('Products fetched:', products.value)
  } catch (error) {
    error.errorMessage.value = '無法載入商品，請檢查網路連線。'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchProducts()
})

const goToDetail = (id) => {
  router.push(`/product/${id}`)
}
</script>

<template>
  <div class="page-container">
    <h2>🔥 熱門商品</h2>

    <!-- 1. Loading 狀態 -->
    <div v-if="isLoading" class="status-msg">
      資料載入中，請稍候...
    </div>

    <!-- 2. Error 狀態 -->
    <div v-else-if="errorMessage" class="status-msg error">
      {{ errorMessage }}
      <button @click="fetchProducts">重試</button>
    </div>

    <!-- 3. 資料渲染區 -->
    <div v-else class="grid">
      <div 
        v-for="item in products" 
        :key="item.id" 
        class="card"
        @click="goToDetail(item.id)"
      >
        <img :src="item.image || item.imageUrl" :alt="item.title" class="thumb" />
        
        <h4 class="title">{{ item.title || item.name }}</h4>
        <p class="price">${{ item.price }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-container { max-width: 800px; margin: 0 auto; padding: 20px; font-family: sans-serif; }
.status-msg { text-align: center; padding: 40px; font-size: 1.1rem; color: #666; }
.status-msg.error { color: #d9534f; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }
.card { border: 1px solid #e0e0e0; border-radius: 8px; padding: 16px; text-align: center; cursor: pointer; transition: transform 0.2s; }
.card:hover { transform: translateY(-4px); box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
.thumb { height: 120px; object-fit: contain; margin-bottom: 12px; }
.title { font-size: 0.95rem; height: 2.8em; overflow: hidden; margin: 8px 0; }
.price { color: #e4393c; font-weight: bold; font-size: 1.1rem; }
</style>
