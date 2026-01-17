<template>
  <div class="page">
    <h1 class="title">🌱 Wellness Tips</h1>
    <p class="subtitle">Simple practices to nurture your mind and body.</p>

    <ul>
      <li>💧 Stay hydrated throughout the day</li>
      <li>🚶 Take short walks to refresh your mind</li>
      <li>🛌 Prioritize restful sleep</li>
      <li>📖 Practice mindfulness or journaling</li>
    </ul>
  </div>
</template>

<script setup>
// No logic needed yet
</script>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem;
}
.title {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}
.subtitle {
  font-size: 1.2rem;
  margin-bottom: 1.5rem;
}
ul {
  list-style: none;
  padding: 0;
}
li {
  margin: 0.5rem 0;
}
</style>
