<script setup>
defineProps({
  todo: { type: Object, required: true },
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle-task', 'delete-task'])
</script>

<template>
  <article class="todo-item" :class="{ done: todo.completed }">
    <div>
      <p class="todo-title">{{ todo.title }}</p>
      <p class="todo-meta">ID: {{ todo.id }}</p>
    </div>
    <div class="actions">
      <button class="secondary-btn" :disabled="disabled" @click="emit('toggle-task')">{{ todo.completed ? 'Undo' : 'Done' }}</button>
      <button class="danger-btn" :disabled="disabled" @click="emit('delete-task')">Delete</button>
    </div>
  </article>
</template>
