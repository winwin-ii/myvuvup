import axiosInstance from './axiosInstance'

export const productApi = {
  getProducts(limit = 3) {
    console.log('getProducts')
    return axiosInstance.get(`/products?limit=${limit}`)
  },
  getProductById(id) {
    return axiosInstance.get(`/products/${id}`)
  }
}


// import axiosInstance from './axiosInstance'

// export const productApi = {
//   getProducts(limit = 6) {
//     alert('getProducts')
//     return axiosInstance.get(`https://fakestoreapi.com/products?limit=${limit}`)
//   },
//   getProductById(id) {
//     return axiosInstance.get(`https://fakestoreapi.com/products/${id}`)
//   }
// }
