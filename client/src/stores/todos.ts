import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from '@/api/client'

interface Todo {
  id: string
  text: string
  completed: boolean
  userId: string
  createdAt: string
  updatedAt: string
}

export const useTodoStore = defineStore('todos', () => {
  const todos = ref<Todo[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchTodos() {
    loading.value = true
    error.value = null

    try {
      const res = await api.get<{ data: Todo[] }>('/todos')
      todos.value = res.data
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch todos'
      error.value = message
    } finally {
      loading.value = false
    }
  }

  async function addTodo(text: string) {
    error.value = null

    try {
      const res = await api.post<{ data: Todo }>('/todos', { text })
      todos.value.unshift(res.data)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to add todo'
      error.value = message
      throw err
    }
  }

  async function toggleTodo(id: string, completed: boolean) {
    const previous = todos.value.find((t) => t.id === id)
    // Optimistic update
    todos.value = todos.value.map((t) => (t.id === id ? { ...t, completed } : t))

    try {
      await api.patch<{ data: Todo }>(`/todos/${id}`, { completed })
    } catch (err) {
      // Rollback on failure
      if (previous) {
        todos.value = todos.value.map((t) => (t.id === id ? previous : t))
      }
      const message = err instanceof Error ? err.message : 'Failed to update todo'
      error.value = message
    }
  }

  async function deleteTodo(id: string) {
    const previous = todos.value
    todos.value = todos.value.filter((t) => t.id !== id)

    try {
      await api.delete(`/todos/${id}`)
    } catch (err) {
      // Rollback on failure
      todos.value = previous
      const message = err instanceof Error ? err.message : 'Failed to delete todo'
      error.value = message
    }
  }

  async function markAllComplete() {
    const previous = todos.value
    todos.value = todos.value.map((t) => ({ ...t, completed: true }))

    try {
      await api.patch('/todos/mark-all')
    } catch (err) {
      // Rollback on failure
      todos.value = previous
      const message = err instanceof Error ? err.message : 'Failed to mark all complete'
      error.value = message
    }
  }

  async function clearCompleted() {
    const previous = todos.value
    todos.value = todos.value.filter((t) => !t.completed)

    try {
      await api.delete('/todos/completed')
    } catch (err) {
      // Rollback on failure
      todos.value = previous
      const message = err instanceof Error ? err.message : 'Failed to clear completed'
      error.value = message
    }
  }

  function clearError() {
    error.value = null
  }

  return {
    todos,
    loading,
    error,
    fetchTodos,
    addTodo,
    toggleTodo,
    deleteTodo,
    markAllComplete,
    clearCompleted,
    clearError,
  }
})
