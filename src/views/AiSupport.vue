<template>
  <div class="page ai-support">
    <!-- Profile Header -->
    <section class="profile-header">
      <img src="@/assets/ai-avatar.jpg" alt="AI Avatar" class="avatar" />
      <div class="profile-info">
        <h2>Wellness Companion 🤖</h2>
        <p class="tagline">Your gentle AI guide for balance and calm</p>
      </div>
    </section>

    <!-- Chat Area -->
    <div class="chat-box" ref="chatRef">
      <ChatMessage role="ai">
        🌸 Hello, I’m your wellness companion. How are you feeling today?
      </ChatMessage>

    
      <ChatMessage
        v-for="(msg, i) in messages"
        :key="i"
        :role="msg.role"
      >
        {{ msg.text }}
      </ChatMessage>

      <div v-if="typing" class="typing">
        <span></span><span></span><span></span>
      </div>
    </div>

    <!-- Input -->
    <form @submit.prevent="sendMessage" class="chat-input">
      <input
        v-model="userInput"
        type="text"
        placeholder="Share how you feel..."
        aria-label="Message"
      />
      <button type="submit" :disabled="sending">
        <i class="fas fa-paper-plane"></i> Send
      </button>
    </form>

    <p class="disclaimer">
      For urgent concerns, consider reaching out to trusted people or local support services.
    </p>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'
import ChatMessage from '../components/chatMessage.vue'
import { getAdvice } from '../services/aiService.js'

const messages = ref([])
const userInput = ref('')
const sending = ref(false)
const typing = ref(false)
const chatRef = ref(null)

watch(messages, async () => {
  await nextTick()
  if (chatRef.value) {
    chatRef.value.scrollTop = chatRef.value.scrollHeight
  }
})

async function sendMessage() {
  const text = userInput.value.trim()
  if (!text || sending.value) return

  messages.value.push({ role: 'user', text })
  userInput.value = ''
  sending.value = true
  typing.value = true

  try {
    const reply = await getAdvice(text)
    await new Promise(r => setTimeout(r, 600))
    messages.value.push({ role: 'ai', text: reply })
  } catch (e) {
    messages.value.push({
      role: 'ai',
      text: 'Sorry, I had trouble responding. Please try again.'
    })
  } finally {
    typing.value = false
    sending.value = false
  }
}
</script>

<style scoped>
/* Profile Header */
.profile-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: linear-gradient(135deg, #ffe4ec, #d8f3dc);
  padding: 1rem;
  border-radius: 20px;
  margin-bottom: 1rem;
}
.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: 3px solid #cdb4db;
}
.profile-info h2 {
  margin: 0;
  font-size: 1.4rem;
  color: #6a0572;
}
.tagline {
  font-size: 0.9rem;
  color: #64748b;
}

/* Chat area */
.chat-box {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1rem;
  height: 55vh;
  overflow-y: auto;
  background: #fffafc;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  margin-bottom: 1rem;
}

/* Chat bubbles */
.message.user .bubble {
  background: #d8f3dc;
  border-radius: 25px 25px 5px 25px;
}
.message.ai .bubble {
  background: #cdb4db;
  border-radius: 25px 25px 25px 5px;
}

/* Typing indicator */
.typing {
  display: inline-flex;
  gap: 6px;
  padding: 0.5rem 0.75rem;
  background: #f1f5f9;
  border-radius: 12px;
  margin-top: 0.5rem;
}
.typing span {
  width: 6px;
  height: 6px;
  background: #ffb5a7;
  border-radius: 50%;
  animation: blink 1.2s infinite;
}
.typing span:nth-child(2) { background: #cdb4db; animation-delay: 0.2s; }
.typing span:nth-child(3) { background: #a2d2ff; animation-delay: 0.4s; }
@keyframes blink {
  0%, 80%, 100% { opacity: 0.3; }
  40% { opacity: 1; }
}

/* Input area */
.chat-input {
  display: flex;
  gap: 0.5rem;
}
.chat-input input {
  flex: 1;
  padding: 0.9rem;
  border-radius: 50px;
  border: 2px solid #a2d2ff;
}
.chat-input button {
  border-radius: 50px;
  background: #ffb5a7;
  color: #333;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
}
.chat-input button:hover:not(:disabled) {
  background: #f08080;
}

/* Disclaimer */
.disclaimer {
  font-size: 0.85rem;
  color: #64748b;
  text-align: center;
}

/* Responsive */
@media (max-width: 768px) {
  .profile-header {
    flex-direction: column;
    text-align: center;
  }
  .chat-box {
    height: 50vh;
  }
  .chat-input {
    flex-direction: column;
  }
  .chat-input button {
    width: 100%;
    justify-content: center;
  }
}
</style>
