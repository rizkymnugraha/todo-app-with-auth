import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from '@/api/client'

interface User {
  id: string
  email: string
  name: string
  createdAt: string
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(localStorage.getItem('token'))
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function init() {
    const storedToken = localStorage.getItem('token')
    if (!storedToken) {
      user.value = null
      token.value = null
      return
    }

    try {
      const res = await api.get<{ data: User }>('/auth/me')
      user.value = res.data
      token.value = storedToken
    } catch {
      localStorage.removeItem('token')
      user.value = null
      token.value = null
    }
  }

  async function login(email: string, password: string) {
    loading.value = true
    error.value = null

    try {
      const res = await api.post<{ data: { user: User; token: string } }>('/auth/login', {
        email,
        password,
      })
      const { user: userData, token: tokenData } = res.data
      localStorage.setItem('token', tokenData)
      user.value = userData
      token.value = tokenData
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed'
      error.value = message
      throw err
    } finally {
      loading.value = false
    }
  }

  async function register(email: string, name: string, password: string) {
    loading.value = true
    error.value = null

    try {
      const res = await api.post<{ data: { user: User; token: string } }>('/auth/register', {
        email,
        name,
        password,
      })
      const { user: userData, token: tokenData } = res.data
      localStorage.setItem('token', tokenData)
      user.value = userData
      token.value = tokenData
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Registration failed'
      error.value = message
      throw err
    } finally {
      loading.value = false
    }
  }

  function logout() {
    localStorage.removeItem('token')
    user.value = null
    token.value = null
  }

  function clearError() {
    error.value = null
  }

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated: () => !!token.value,
    init,
    login,
    register,
    logout,
    clearError,
  }
})
