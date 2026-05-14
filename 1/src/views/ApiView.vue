<script setup>
import { computed, onMounted, ref } from 'vue'
import TodoForm from '../components/TodoForm.vue'
import TodoList from '../components/TodoList.vue'
import Popup from '../components/Popup.vue'

const STORAGE_KEY = 'lab6-advanced-vue-api-todos'

const todos = ref([])
const isLoading = ref(false)
const errorMessage = ref('')
const popupOpen = ref(false)
const todoToDelete = ref(null)

const totalCount = computed(() => todos.value.length)
const completedCount = computed(() => todos.value.filter((todo) => todo.completed).length)

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos.value))
}

function loadTodos() {
  const raw = localStorage.getItem(STORAGE_KEY)
  todos.value = raw ? JSON.parse(raw) : []
}

function nextId() {
  return todos.value.length ? Math.max(...todos.value.map((todo) => todo.id)) + 1 : 1
}

async function createRemoteTodo(title) {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId: 1, title, completed: false }),
  })
  if (!response.ok) throw new Error('Failed to create task on API')
  return response.json()
}

async function updateRemoteTodo(todo) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${todo.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed: !todo.completed }),
  })
  if (!response.ok) throw new Error('Failed to update task on API')
  return response.json()
}

async function deleteRemoteTodo(todo) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${todo.id}`, {
    method: 'DELETE',
  })
  if (!response.ok) throw new Error('Failed to delete task on API')
}

async function addTodo(title) {
  errorMessage.value = ''
  isLoading.value = true
  try {
    await createRemoteTodo(title)
    todos.value.unshift({ id: nextId(), title, completed: false })
    saveTodos()
  } catch (error) {
    errorMessage.value = error.message
  } finally {
    isLoading.value = false
  }
}

async function toggleTodo(id) {
  errorMessage.value = ''
  const todo = todos.value.find((item) => item.id === id)
  if (!todo) return
  isLoading.value = true
  try {
    await updateRemoteTodo(todo)
    todo.completed = !todo.completed
    saveTodos()
  } catch (error) {
    errorMessage.value = error.message
  } finally {
    isLoading.value = false
  }
}

function requestDelete(todo) {
  todoToDelete.value = todo
  popupOpen.value = true
}

function closePopup() {
  popupOpen.value = false
  todoToDelete.value = null
}

async function confirmDelete() {
  if (!todoToDelete.value) return
  errorMessage.value = ''
  isLoading.value = true
  try {
    await deleteRemoteTodo(todoToDelete.value)
    todos.value = todos.value.filter((todo) => todo.id !== todoToDelete.value.id)
    saveTodos()
    closePopup()
  } catch (error) {
    errorMessage.value = error.message
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadTodos()
})
</script>

<template>
  <section class="card">
    <h2>Fake API mode</h2>
    <p class="subtitle">State changes only after valid fake API response.</p>
    <p class="stats">Total: {{ totalCount }} | Completed: {{ completedCount }}</p>

    <TodoForm :disabled="isLoading" @submit-task="addTodo" />
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    <TodoList :todos="todos" :disabled="isLoading" @toggle-task="toggleTodo" @delete-task="requestDelete" />

    <Popup :open="popupOpen" @close="closePopup">
      <div class="popup-body">
        <h3>Delete task</h3>
        <p>Are you sure you want to delete <strong>{{ todoToDelete?.title }}</strong>?</p>
        <div class="actions">
          <button class="secondary-btn" @click="closePopup">Cancel</button>
          <button class="danger-btn" @click="confirmDelete">Delete</button>
        </div>
      </div>
    </Popup>
  </section>
</template>
