<script setup>
import { onMounted } from 'vue'
import { useTodoStore } from '../stores/todoStore'

const store = useTodoStore()

onMounted(() => {
  store.loadTasks()
})
</script>

<template>
  <section class="card">
    <h2>All tasks</h2>
    <p v-if="!store.tasks.length" class="muted">No tasks yet.</p>
    <div v-else class="todo-list">
      <article v-for="task in store.tasks" :key="task.id" class="todo-item" :class="{ done: task.completed }">
        <div>
          <p class="title">{{ task.title }}</p>
          <p class="muted">ID: {{ task.id }}</p>
        </div>
        <div class="actions">
          <RouterLink :to="`/task/${task.id}`">Open</RouterLink>
          <RouterLink :to="`/task/${task.id}/complete`">{{ task.completed ? 'Undo' : 'Complete' }}</RouterLink>
          <RouterLink :to="`/task/${task.id}/delete`">Delete</RouterLink>
        </div>
      </article>
    </div>
  </section>
</template>
