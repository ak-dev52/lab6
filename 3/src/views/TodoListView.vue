<script setup>
import { onMounted, ref } from 'vue'
import { loadTodos } from '../store/todos'

const todos = ref([])

onMounted(() => {
  todos.value = loadTodos()
})
</script>

<template>
  <section class="card">
    <h2>All tasks</h2>
    <p v-if="!todos.length" class="muted">No tasks yet.</p>
    <div v-else class="todo-list">
      <article v-for="todo in todos" :key="todo.id" class="todo-item" :class="{ done: todo.completed }">
        <div>
          <p class="title">{{ todo.title }}</p>
          <p class="muted">ID: {{ todo.id }}</p>
        </div>
        <div class="actions">
          <RouterLink :to="`/task/${todo.id}`">Open</RouterLink>
          <RouterLink :to="`/task/${todo.id}/complete`">{{ todo.completed ? 'Undo' : 'Complete' }}</RouterLink>
          <RouterLink :to="`/task/${todo.id}/delete`">Delete</RouterLink>
        </div>
      </article>
    </div>
  </section>
</template>
