<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTodoStore } from '../stores/todoStore'

const route = useRoute()
const store = useTodoStore()
const deleted = ref(false)

onMounted(() => {
  if (!store.tasks.length) {
    store.loadTasks()
  }
  deleted.value = store.deleteTask(route.params.id)
})
</script>

<template>
  <section class="card">
    <h2>Delete task</h2>
    <p>{{ deleted ? 'Task deleted' : 'Task not found' }}</p>
    <RouterLink to="/">Back to list</RouterLink>
  </section>
</template>
