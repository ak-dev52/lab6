const STORAGE_KEY = 'lab6-routing-todos'

export function loadTodos() {
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : []
}

export function saveTodos(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}

export function getNextId(todos) {
  return todos.length ? Math.max(...todos.map((todo) => todo.id)) + 1 : 1
}

export function addTodo(title) {
  const todos = loadTodos()
  const todo = { id: getNextId(todos), title, completed: false }
  todos.unshift(todo)
  saveTodos(todos)
  return todo
}

export function getTodoById(id) {
  return loadTodos().find((todo) => todo.id === Number(id))
}

export function toggleTodo(id) {
  const todos = loadTodos()
  const todo = todos.find((item) => item.id === Number(id))
  if (!todo) return false
  todo.completed = !todo.completed
  saveTodos(todos)
  return true
}

export function deleteTodo(id) {
  const todos = loadTodos()
  const nextTodos = todos.filter((todo) => todo.id !== Number(id))
  if (nextTodos.length === todos.length) return false
  saveTodos(nextTodos)
  return true
}
