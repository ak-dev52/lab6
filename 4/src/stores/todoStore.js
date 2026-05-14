import { defineStore } from 'pinia'

const STORAGE_KEY = 'lab6-routing-pinia-todos'

export const useTodoStore = defineStore('todoStore', {
  state: () => ({
    tasks: [],
  }),
  actions: {
    loadTasks() {
      const raw = localStorage.getItem(STORAGE_KEY)
      this.tasks = raw ? JSON.parse(raw) : []
    },
    persistTasks() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tasks))
    },
    getNextId() {
      return this.tasks.length ? Math.max(...this.tasks.map((task) => task.id)) + 1 : 1
    },
    addTask(title) {
      this.tasks.unshift({ id: this.getNextId(), title, completed: false })
      this.persistTasks()
    },
    getTaskById(id) {
      return this.tasks.find((task) => task.id === Number(id))
    },
    toggleTask(id) {
      const task = this.tasks.find((item) => item.id === Number(id))
      if (!task) return false
      task.completed = !task.completed
      this.persistTasks()
      return true
    },
    deleteTask(id) {
      const oldLength = this.tasks.length
      this.tasks = this.tasks.filter((task) => task.id !== Number(id))
      this.persistTasks()
      return this.tasks.length !== oldLength
    },
  },
})
