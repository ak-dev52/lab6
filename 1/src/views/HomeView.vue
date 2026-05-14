<template>
  <section class="card home-card">
    <h2>Choose implementation</h2>
    <p class="subtitle">This project contains two versions of Advanced Vue task.</p>

    <div class="mode-grid">
      <RouterLink class="mode-card" to="/offline">
        <h3>Offline mode</h3>
        <p>Works without internet.</p>
      </RouterLink>

      <RouterLink class="mode-card" to="/api">
        <h3>Fake API mode</h3>
        <p>State changes only after valid API response.</p>
      </RouterLink>
    </div>
  </section>
</template>
