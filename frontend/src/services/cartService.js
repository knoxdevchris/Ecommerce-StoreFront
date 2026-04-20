import { apiClient } from './apiClient'

export const cartService = {
  getForUser: (userId) => apiClient.get(`/cart/user/${userId}`, { auth: true }),
  addItem: (userId, productId, quantity = 1) =>
    apiClient.post('/cart', { userId, productId, quantity }, { auth: true }),
  updateQuantity: (cartItemId, quantity) =>
    apiClient.patch(`/cart/${cartItemId}/quantity?quantity=${quantity}`, undefined, { auth: true }),
  remove: (cartItemId) => apiClient.delete(`/cart/${cartItemId}`, { auth: true }),
  clear: (userId) => apiClient.delete(`/cart/user/${userId}`, { auth: true }),
  count: (userId) => apiClient.get(`/cart/user/${userId}/count`, { auth: true }),
}
