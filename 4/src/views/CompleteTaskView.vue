<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTodoStore } from '../stores/todoStore'

const route = useRoute()
const store = useTodoStore()
const changed = ref(false)

onMounted(() => {
  if (!store.tasks.length) {
    store.loadTasks()
  }
  changed.value = store.toggleTask(route.params.id)
})
</script>

<template>
  <section class="card">
    <h2>Task status</h2>
    <p>{{ changed ? 'Task status has been changed' : 'Task not found' }}</p>
    <RouterLink to="/">Back to list</RouterLink>
  </section>
</template>
