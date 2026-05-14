<template>
  <div class="page-shell">
    <header class="header">
      <h1>Routing Todo App</h1>
      <nav class="nav">
        <RouterLink to="/">Tasks</RouterLink>
        <RouterLink to="/add">Add</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav>
    </header>
    <main class="main">
      <RouterView />
    </main>
  </div>
</template>
