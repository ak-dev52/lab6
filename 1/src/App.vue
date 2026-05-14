<template>
  <div class="page-shell">
    <header class="header">
      <h1>Advanced Vue</h1>
      <nav class="nav">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/offline">Offline</RouterLink>
        <RouterLink to="/api">Fake API</RouterLink>
      </nav>
    </header>

    <main class="main">
      <RouterView />
    </main>
  </div>
</template>
