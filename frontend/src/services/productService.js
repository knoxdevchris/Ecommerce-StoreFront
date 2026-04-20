import { apiClient } from './apiClient'

export const productService = {
  list: () => apiClient.get('/products'),
  getById: (id) => apiClient.get(`/products/${id}`),
  search: (query) => apiClient.get(`/products/search?query=${encodeURIComponent(query)}`),
  byCategory: (category) => apiClient.get(`/products/category/${encodeURIComponent(category)}`),
  byBrand: (brand) => apiClient.get(`/products/brand/${encodeURIComponent(brand)}`),
}
