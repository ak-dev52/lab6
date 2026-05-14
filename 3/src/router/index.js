import { createRouter, createWebHistory } from 'vue-router'
import TodoListView from '../views/TodoListView.vue'
import AddTaskView from '../views/AddTaskView.vue'
import TaskView from '../views/TaskView.vue'
import AboutView from '../views/AboutView.vue'
import DeleteTaskView from '../views/DeleteTaskView.vue'
import CompleteTaskView from '../views/CompleteTaskView.vue'

const routes = [
  { path: '/', component: TodoListView },
  { path: '/add', component: AddTaskView },
  { path: '/task/:id', component: TaskView, props: true },
  { path: '/task/:id/delete', component: DeleteTaskView, props: true },
  { path: '/task/:id/complete', component: CompleteTaskView, props: true },
  { path: '/about', component: AboutView },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
