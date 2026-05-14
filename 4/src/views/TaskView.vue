<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTodoStore } from '../stores/todoStore'

const route = useRoute()
const store = useTodoStore()

onMounted(() => {
  if (!store.tasks.length) {
    store.loadTasks()
  }
})

const task = computed(() => store.getTaskById(route.params.id))
</script>

<template>
  <section class="card">
    <h2>Task details</h2>
    <div v-if="task">
      <p><strong>ID:</strong> {{ task.id }}</p>
      <p><strong>Title:</strong> {{ task.title }}</p>
      <p><strong>Status:</strong> {{ task.completed ? 'Completed' : 'Not completed' }}</p>
      <div class="actions top-gap">
        <RouterLink :to="`/task/${task.id}/complete`">Change status</RouterLink>
        <RouterLink :to="`/task/${task.id}/delete`">Delete</RouterLink>
      </div>
    </div>
    <p v-else class="muted">Task not found.</p>
  </section>
</template>
