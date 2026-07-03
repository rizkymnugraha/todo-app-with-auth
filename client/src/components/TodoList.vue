<script setup lang="ts">
interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: string
}

defineProps<{
  todos: Todo[]
}>()

const emit = defineEmits<{
  toggle: [id: string, completed: boolean]
  delete: [id: string]
}>()
</script>

<template>
  <ul class="todo-list">
    <li
      v-for="todo in todos"
      :key="todo.id"
      class="todo-item"
      :class="{ completed: todo.completed }"
    >
      <label class="todo-checkbox">
        <input
          type="checkbox"
          :checked="todo.completed"
          @change="emit('toggle', todo.id, !todo.completed)"
        />
        <span class="checkmark"></span>
      </label>

      <span class="todo-text">{{ todo.text }}</span>

      <button
        class="todo-delete"
        @click="emit('delete', todo.id)"
        title="Delete task"
      >
        &times;
      </button>
    </li>
  </ul>
</template>

<style scoped>
.todo-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.875rem 1rem;
  background: white;
  border-radius: 10px;
  margin-bottom: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  transition: all 0.2s;
}

.todo-item:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.todo-item.completed {
  opacity: 0.7;
}

.todo-checkbox {
  display: flex;
  align-items: center;
  cursor: pointer;
  position: relative;
}

.todo-checkbox input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
}

.checkmark {
  width: 22px;
  height: 22px;
  border: 2px solid #cbd5e1;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.todo-checkbox input:checked ~ .checkmark {
  background: #667eea;
  border-color: #667eea;
}

.todo-checkbox input:checked ~ .checkmark::after {
  content: '✓';
  color: white;
  font-size: 14px;
  font-weight: bold;
}

.todo-text {
  flex: 1;
  font-size: 1rem;
  color: #1e293b;
}

.todo-item.completed .todo-text {
  text-decoration: line-through;
  color: #94a3b8;
}

.todo-delete {
  background: none;
  border: none;
  color: #94a3b8;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.25rem;
  line-height: 1;
  border-radius: 4px;
  transition: all 0.2s;
  opacity: 0;
}

.todo-item:hover .todo-delete {
  opacity: 1;
}

.todo-delete:hover {
  color: #dc2626;
  background: #fef2f2;
}
</style>
