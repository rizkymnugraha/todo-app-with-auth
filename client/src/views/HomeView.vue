<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import Navbar from '@/components/Navbar.vue'

const authStore = useAuthStore()
const router = useRouter()

onMounted(async () => {
  await authStore.init()
  // If already authenticated, redirect to dashboard
  if (authStore.isAuthenticated()) {
    router.push({ name: 'dashboard' })
  }
})
</script>

<template>
  <div class="home">
    <Navbar />
    <main class="hero">
      <div class="hero-content">
        <h1 class="hero-title">Todo App</h1>
        <p class="hero-subtitle">
          A fullstack todo application with user authentication.
          Built with Vue 3, Express, and Prisma.
        </p>
        <div class="hero-actions">
          <RouterLink to="/register" class="btn btn-primary">Get Started</RouterLink>
          <RouterLink to="/login" class="btn btn-secondary">Sign In</RouterLink>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.home {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.hero {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.hero-content {
  text-align: center;
  max-width: 600px;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-subtitle {
  font-size: 1.2rem;
  color: #64748b;
  margin-bottom: 2.5rem;
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.btn {
  padding: 0.75rem 2rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s;
}

.btn-primary {
  background: #667eea;
  color: white;
}

.btn-primary:hover {
  background: #5a6fd6;
  transform: translateY(-1px);
}

.btn-secondary {
  background: transparent;
  color: #667eea;
  border: 2px solid #667eea;
}

.btn-secondary:hover {
  background: #667eea;
  color: white;
  transform: translateY(-1px);
}
</style>
