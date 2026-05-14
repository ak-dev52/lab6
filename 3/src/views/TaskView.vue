<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getTodoById } from '../store/todos'

const route = useRoute()
const todo = computed(() => getTodoById(route.params.id))
</script>

<template>
  <section class="card">
    <h2>Task details</h2>
    <div v-if="todo">
      <p><strong>ID:</strong> {{ todo.id }}</p>
      <p><strong>Title:</strong> {{ todo.title }}</p>
      <p><strong>Status:</strong> {{ todo.completed ? 'Completed' : 'Not completed' }}</p>
      <div class="actions top-gap">
        <RouterLink :to="`/task/${todo.id}/complete`">Change status</RouterLink>
        <RouterLink :to="`/task/${todo.id}/delete`">Delete</RouterLink>
      </div>
    </div>
    <p v-else class="muted">Task not found.</p>
  </section>
</template>
