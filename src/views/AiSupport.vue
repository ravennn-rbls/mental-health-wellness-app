<template>
  <div class="page">
    <h1 class="title">🤖 AI Mood Support</h1>
    <p class="subtitle">Get supportive messages tailored to how you feel.</p>

    <!-- Mood category -->
    <h3 class="section-title">Select Mood Category</h3>
    <select v-model="category" class="input">
      <option>Stress</option>
      <option>Sad</option>
      <option>Tired</option>
      <option>Anxious</option>
    </select>

    <!-- Mood input -->
    <h3 class="section-title">Describe Your Mood</h3>
    <textarea
      v-model="mood"
      class="input"
      rows="3"
      maxlength="200"
      placeholder="Describe how you feel..."
    ></textarea>
    <p class="char-count">{{ mood.length }}/200 characters</p>

    <!-- Buttons -->
    <div class="btn-group">
      <button @click="askAI">Get Support Message</button>
      <button @click="retry">Retry</button>
    </div>

    <!-- Offline mode toggle -->
    <label class="toggle">
      <input type="checkbox" v-model="offlineMode" />
      <span>Offline Mode (use fallback messages)</span>
    </label>

    <!-- Current response -->
    <div class="response">
      <p v-if="loading">AI is thinking...</p>
      <p v-else>{{ aiMessage }}</p>
    </div>

    <!-- History -->
    <div class="history">
      <h3 class="section-title">Message History</h3>
      <ul>
        <li v-for="(item, i) in history" :key="i" class="history-item">
          <p><strong>You ({{ item.category }}):</strong> {{ item.mood }}</p>
          <p><strong>AI:</strong> {{ item.response }}</p>
          <div class="reactions">
            <span @click="react('😊', i)">😊</span>
            <span @click="react('👍', i)">👍</span>
            <span @click="react('❤️', i)">❤️</span>
            <span v-if="item.reaction" class="reaction">Reaction: {{ item.reaction }}</span>
          </div>
        </li>
      </ul>
    </div>

    <!-- Disclaimer -->
    <p class="disclaimer">
      ⚠️ This is not medical advice. For serious concerns, please consult a professional.
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { getAiMessage } from '../services/aiService'
import { fallbackMessages } from '../services/fallbackMessages'

const mood = ref("")
const category = ref("Stress")
const aiMessage = ref("")
const loading = ref(false)
const history = ref([])
const offlineMode = ref(false)

async function askAI() {
  if (mood.value.length > 200) {
    alert("Please keep your description under 200 characters.")
    return
  }

  loading.value = true
  try {
    let msg
    if (offlineMode.value) {
      // Use fallback messages if offline mode is enabled
      msg = fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)]
    } else {
      // Otherwise always call Groq AI
      msg = await getAiMessage(
        `Give a supportive message for someone who feels ${category.value}: ${mood.value}`
      )
    }

    aiMessage.value = msg
    history.value.push({ mood: mood.value, category: category.value, response: msg, reaction: null })
    mood.value = "" // reset input
  } catch (error) {
    aiMessage.value = "⚠️ Sorry, something went wrong. Please try again."
  } finally {
    loading.value = false
  }
}

function retry() {
  if (history.value.length > 0) {
    const last = history.value[history.value.length - 1]
    mood.value = last.mood
    category.value = last.category
    askAI()
  }
}

function react(emoji, index) {
  history.value[index].reaction = emoji
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  text-align: center;
  padding: 2rem;
  background: linear-gradient(to bottom right, #e0f7fa, #f1f8e9);
}

.title {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  color: #1565c0;
}

.subtitle {
  font-size: 1.2rem;
  margin-bottom: 1.5rem;
  color: #555;
}

.section-title {
  margin-top: 1rem;
  font-weight: 600;
  color: #333;
}

.input {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 0.75rem;
  width: 100%;
  max-width: 400px;
  margin: 0.5rem auto;
}

.char-count {
  font-size: 0.8rem;
  color: #777;
}

.btn-group {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}

.btn-group button {
  background: #1565c0;
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  cursor: pointer;
}

.btn-group button:hover {
  background: #0d47a1;
}

.toggle {
  margin-top: 1rem;
  font-size: 0.9rem;
  color: #444;
}

.response {
  margin-top: 1.5rem;
  padding: 1rem;
  background: #e8f5e9;
  border-radius: 8px;
  max-width: 500px;
}

.history {
  margin-top: 2rem;
  width: 100%;
  max-width: 500px;
}

.history-item {
  background: #fafafa;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
}

.reactions span {
  cursor: pointer;
  margin-right: 0.5rem;
}

.reaction {
  margin-left: 1rem;
  font-size: 0.85rem;
  color: #666;
}

.disclaimer {
  font-size: 0.75rem;
  color: #888;
  margin-top: 2rem;
}
</style>
