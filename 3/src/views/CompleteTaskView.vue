<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { toggleTodo } from '../store/todos'

const route = useRoute()
const changed = ref(false)

onMounted(() => {
  changed.value = toggleTodo(route.params.id)
})
</script>

<template>
  <section class="card">
    <h2>Task status</h2>
    <p>{{ changed ? 'Task status has been changed' : 'Task not found' }}</p>
    <RouterLink to="/">Back to list</RouterLink>
  </section>
</template>
