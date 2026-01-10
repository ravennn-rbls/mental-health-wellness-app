<template>
  <div class="page breathing">
    <h2 class="page-title">🌬️ Breathing Exercises</h2>

    <div class="card breathing-card">
      <h3 class="exercise-title">4‑7‑8 Technique</h3>
      <div class="breathing-circle" ref="circle"></div>
      <p class="breathing-prompt">{{ currentPrompt }}</p>

      <ul class="exercise-steps">
        <li>✨ Inhale gently through your nose for <strong>4 seconds</strong></li>
        <li>⏳ Hold your breath calmly for <strong>7 seconds</strong></li>
        <li>💨 Exhale slowly through your mouth for <strong>8 seconds</strong></li>
      </ul>

      <div class="btn-group">
        <button class="btn start-btn" @click="startBreathing">Start Exercise</button>
        <button class="btn stop-btn" @click="stopBreathing">Stop Exercise</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, inject, onUnmounted } from 'vue'

const currentPrompt = ref('')
let audio = inject('backgroundAudio') // global audio provided in main.js
let promptTimer = null

function startBreathing() {
  const circle = document.querySelector('.breathing-circle')
  circle.classList.add('animate')

  // Play background audio
  if (audio) {
    audio.loop = true
    audio.play()
  }

  // Cycle prompts
  let cycle = ['Inhale…', 'Hold…', 'Exhale…']
  let timings = [4000, 7000, 8000]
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
  const circle = document.querySelector('.breathing-circle')
  circle.classList.remove('animate')
  currentPrompt.value = ''
  if (audio) {
    audio.pause()
    audio.currentTime = 0
  }
  if (promptTimer) {
    clearTimeout(promptTimer)
    promptTimer = null
  }
}

// Ensure audio stops when leaving page
onUnmounted(() => {
  stopBreathing()
})
</script>
