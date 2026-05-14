<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { addTodo } from '../store/todos'

const title = ref('')
const router = useRouter()

function submitTask() {
  const value = title.value.trim()
  if (!value) return
  addTodo(value)
  router.push('/')
}
</script>

<template>
  <section class="card">
    <h2>Add task</h2>
    <form class="form" @submit.prevent="submitTask">
      <input v-model="title" type="text" placeholder="Enter task title" />
      <button type="submit">Add</button>
    </form>
  </section>
</template>
