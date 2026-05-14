<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { deleteTodo } from '../store/todos'

const route = useRoute()
const deleted = ref(false)

onMounted(() => {
  deleted.value = deleteTodo(route.params.id)
})
</script>

<template>
  <section class="card">
    <h2>Delete task</h2>
    <p>{{ deleted ? 'Task deleted' : 'Task not found' }}</p>
    <RouterLink to="/">Back to list</RouterLink>
  </section>
</template>
