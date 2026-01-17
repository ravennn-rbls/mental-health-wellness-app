<template>
  <div class="page">
    <h1 class="title">🌬️ Breathing Exercises</h1>
    <p class="subtitle">Practice calm and mindful breathing to reduce stress.</p>

    <h3 class="section-title">4‑7‑8 Technique</h3>
    <p>{{ currentPrompt }}</p>

    <ul>
      <li>Inhale through your nose for 4 seconds</li>
      <li>Hold your breath for 7 seconds</li>
      <li>Exhale through your mouth for 8 seconds</li>
    </ul>

    <div class="btn-group">
      <button @click="startBreathing">Start Exercise</button>
      <button @click="stopBreathing">Stop Exercise</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onUnmounted } from 'vue'

const currentPrompt = ref('')
let promptTimer = null

function startBreathing() {
  const cycle = ['Inhale…', 'Hold…', 'Exhale…']
  const timings = [4000, 7000, 8000]
  let i = 0

  function nextPrompt() {
    currentPrompt.value = cycle[i]
    promptTimer = setTimeout(() => {
      i = (i + 1) % cycle.length
      nextPrompt()
    }, timings[i])
  }
  nextPrompt()
}

function stopBreathing() {
  currentPrompt.value = ''
  if (promptTimer) {
    clearTimeout(promptTimer)
    promptTimer = null
  }
}

onUnmounted(() => {
  stopBreathing()
})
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
.section-title {
  margin-top: 1rem;
  font-weight: 600;
}
.btn-group {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}
</style>
