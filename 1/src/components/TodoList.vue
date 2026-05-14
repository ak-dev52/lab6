<script setup>
import TodoItem from './TodoItem.vue'

defineProps({
  todos: { type: Array, required: true },
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle-task', 'delete-task'])
</script>

<template>
  <div class="todo-list">
    <p v-if="!todos.length" class="empty">No tasks yet.</p>
    <TodoItem
      v-for="todo in todos"
      :key="todo.id"
      :todo="todo"
      :disabled="disabled"
      @toggle-task="emit('toggle-task', todo.id)"
      @delete-task="emit('delete-task', todo)"
    />
  </div>
</template>
