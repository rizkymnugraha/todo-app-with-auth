<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  add: [text: string]
}>()

const text = ref('')
const isSubmitting = ref(false)

async function handleSubmit() {
  const trimmed = text.value.trim()
  if (!trimmed) return

  isSubmitting.value = true

  try {
    await emit('add', trimmed)
    text.value = ''
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form class="todo-form" @submit.prevent="handleSubmit">
    <input
      v-model="text"
      type="text"
      class="todo-input"
      placeholder="What needs to be done?"
      @keyup.enter="handleSubmit"
      :disabled="isSubmitting"
    />
    <button type="submit" class="todo-submit" :disabled="!text.trim() || isSubmitting">
      Add
    </button>
  </form>
</template>

<style scoped>
.todo-form {
  display: flex;
  gap: 0.5rem;
}

.todo-input {
  flex: 1;
  padding: 0.875rem 1rem;
  border: 1.5px solid #e2e8f0;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.2s;
  background: white;
}

.todo-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.todo-submit {
  padding: 0.875rem 1.5rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}

.todo-submit:hover:not(:disabled) {
  background: #5a6fd6;
}

.todo-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
