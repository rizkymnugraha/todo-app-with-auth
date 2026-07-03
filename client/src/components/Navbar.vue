<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()

function handleLogout() {
  authStore.logout()
  router.push('/')
}
</script>

<template>
  <nav class="navbar">
    <div class="navbar-inner">
      <RouterLink to="/" class="navbar-brand">Todo App</RouterLink>

      <div class="navbar-links">
        <template v-if="authStore.isAuthenticated()">
          <span class="navbar-user">{{ authStore.user?.name }}</span>
          <RouterLink to="/dashboard" class="nav-link">Dashboard</RouterLink>
          <button class="nav-link btn-logout" @click="handleLogout">Logout</button>
        </template>
        <template v-else>
          <RouterLink to="/login" class="nav-link">Sign In</RouterLink>
          <RouterLink to="/register" class="nav-link nav-cta">Sign Up</RouterLink>
        </template>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background: white;
  border-bottom: 1px solid #e2e8f0;
  padding: 0 1.5rem;
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar-inner {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
}

.navbar-brand {
  font-size: 1.25rem;
  font-weight: 700;
  color: #667eea;
  text-decoration: none;
}

.navbar-links {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.navbar-user {
  font-size: 0.875rem;
  color: #64748b;
}

.nav-link {
  font-size: 0.875rem;
  font-weight: 500;
  color: #475569;
  text-decoration: none;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  transition: all 0.2s;
  background: none;
  border: none;
  cursor: pointer;
}

.nav-link:hover {
  background: #f1f5f9;
  color: #1e293b;
}

.nav-cta {
  background: #667eea;
  color: white !important;
}

.nav-cta:hover {
  background: #5a6fd6 !important;
}

.btn-logout {
  color: #dc2626;
}

.btn-logout:hover {
  background: #fef2f2;
}
</style>
