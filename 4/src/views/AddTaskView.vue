<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useTodoStore } from '../stores/todoStore'

const title = ref('')
const router = useRouter()
const store = useTodoStore()

onMounted(() => {
  if (!store.tasks.length) {
    store.loadTasks()
  }
})

function submitTask() {
  const value = title.value.trim()
  if (!value) return
  store.addTask(value)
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
