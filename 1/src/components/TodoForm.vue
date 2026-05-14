<script setup>
import { ref } from 'vue'

defineProps({
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['submit-task'])
const title = ref('')

function submitTask() {
  const value = title.value.trim()
  if (!value) return
  emit('submit-task', value)
  title.value = ''
}
</script>

<template>
  <form class="todo-form" @submit.prevent="submitTask">
    <input v-model="title" type="text" placeholder="Enter a task" :disabled="disabled" />
    <button class="primary-btn" type="submit" :disabled="disabled">Add task</button>
  </form>
</template>
