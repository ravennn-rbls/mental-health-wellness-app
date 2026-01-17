<template>
  <div class="home-page">
    <div class="content">
      <h1 class="title">🌿 Welcome to Mental Health Wellness App</h1>
      <p class="subtitle">
        Your companion for mindfulness, breathing, and emotional support.
      </p>
    </div>
  </div>
</template>

<script setup>
// No logic needed
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #3b82f6, #10b981);
  color: white;
  text-align: center;
  padding: 2rem;
}

.content {
  max-width: 600px;
}

.title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.subtitle {
  font-size: 1.25rem;
  font-weight: 400;
  opacity: 0.9;
}
</style>
