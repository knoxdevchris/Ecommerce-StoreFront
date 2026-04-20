import { apiClient } from './apiClient'

export const authService = {
  login: (email, password) =>
    apiClient.post('/auth/login', { email, password }),

  register: (username, email, password) =>
    apiClient.post('/auth/register', { username, email, password }),

  changePassword: (currentPassword, newPassword) =>
    apiClient.post(
      '/auth/change-password',
      { currentPassword, newPassword },
      { auth: true }
    ),
}
