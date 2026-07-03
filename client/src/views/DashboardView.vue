<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useTodoStore } from '@/stores/todos'
import { useAuthStore } from '@/stores/auth'
import Navbar from '@/components/Navbar.vue'
import TodoForm from '@/components/TodoForm.vue'
import TodoList from '@/components/TodoList.vue'

const todoStore = useTodoStore()
const authStore = useAuthStore()

const activeTodos = computed(() => todoStore.todos.filter((t) => !t.completed))
const completedTodos = computed(() => todoStore.todos.filter((t) => t.completed))
const hasActive = computed(() => activeTodos.value.length > 0)
const hasCompleted = computed(() => completedTodos.value.length > 0)

onMounted(() => {
  todoStore.fetchTodos()
})
</script>

<template>
  <div class="dashboard">
    <Navbar />
    <main class="dashboard-main">
      <div class="dashboard-header">
        <div>
          <h1 class="dashboard-title">My Tasks</h1>
          <p class="dashboard-greeting" v-if="authStore.user">
            Welcome back, {{ authStore.user.name }}
          </p>
        </div>
      </div>

      <div class="dashboard-stats">
        <div class="stat-card">
          <span class="stat-value">{{ todoStore.todos.length }}</span>
          <span class="stat-label">Total</span>
        </div>
        <div class="stat-card">
          <span class="stat-value">{{ activeTodos.length }}</span>
          <span class="stat-label">Active</span>
        </div>
        <div class="stat-card">
          <span class="stat-value">{{ completedTodos.length }}</span>
          <span class="stat-label">Completed</span>
        </div>
      </div>

      <div v-if="todoStore.error" class="error-banner">
        {{ todoStore.error }}
        <button @click="todoStore.clearError()" class="error-dismiss">&times;</button>
      </div>

      <TodoForm @add="todoStore.addTodo" />

      <!-- Bulk actions toolbar -->
      <div class="bulk-actions" v-if="hasActive">
        <button class="btn-bulk" @click="todoStore.markAllComplete()">
          ✓ Mark all as complete
        </button>
      </div>

      <div class="todo-section">
        <h2 class="section-title" v-if="hasActive">
          Active Tasks ({{ activeTodos.length }})
        </h2>

        <TodoList
          :todos="activeTodos"
          @toggle="(id, completed) => todoStore.toggleTodo(id, completed)"
          @delete="(id) => todoStore.deleteTodo(id)"
        />

        <div v-if="!hasActive && todoStore.todos.length === 0" class="empty-state">
          <p>No tasks yet. Add one above!</p>
        </div>
        <div v-if="!hasActive && todoStore.todos.length > 0" class="empty-state all-done">
          <p>All tasks complete! 🎉</p>
        </div>

        <div v-if="hasCompleted" class="completed-section">
          <h2 class="section-title">Completed ({{ completedTodos.length }})</h2>
          <TodoList
            :todos="completedTodos"
            @toggle="(id, completed) => todoStore.toggleTodo(id, completed)"
            @delete="(id) => todoStore.deleteTodo(id)"
          />
          <button class="btn-clear" @click="todoStore.clearCompleted()">
            Clear completed
          </button>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.dashboard {
  min-height: 100vh;
  background: #f8fafc;
}

.dashboard-main {
  max-width: 720px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}

.dashboard-header {
  margin-bottom: 1.5rem;
}

.dashboard-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #1e293b;
}

.dashboard-greeting {
  color: #64748b;
  margin-top: 0.25rem;
}

.dashboard-stats {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  flex: 1;
  background: white;
  border-radius: 10px;
  padding: 1rem;
  text-align: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}

.stat-value {
  display: block;
  font-size: 1.5rem;
  font-weight: 700;
  color: #667eea;
}

.stat-label {
  font-size: 0.8rem;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.bulk-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

.btn-bulk {
  padding: 0.5rem 1rem;
  background: transparent;
  border: 1.5px solid #e2e8f0;
  border-radius: 8px;
  color: #667eea;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-bulk:hover {
  border-color: #667eea;
  background: #f0f4ff;
}

.error-banner {
  background: #fef2f2;
  color: #dc2626;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.875rem;
}

.error-dismiss {
  background: none;
  border: none;
  color: #dc2626;
  font-size: 1.25rem;
  cursor: pointer;
  padding: 0 0.25rem;
}

.todo-section {
  margin-top: 2rem;
}

.section-title {
  font-size: 1rem;
  font-weight: 600;
  color: #64748b;
  margin-bottom: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.empty-state {
  text-align: center;
  padding: 3rem 1rem;
  color: #94a3b8;
}

.all-done {
  font-size: 1.1rem;
}

.completed-section {
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #e2e8f0;
}

.btn-clear {
  display: block;
  width: 100%;
  padding: 0.75rem;
  margin-top: 1rem;
  background: transparent;
  border: 1.5px dashed #e2e8f0;
  border-radius: 8px;
  color: #94a3b8;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-clear:hover {
  border-color: #fca5a5;
  color: #dc2626;
}
</style>
