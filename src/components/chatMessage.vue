<template>
  <div class="message" :class="role">
    <div class="bubble">
      <slot />
    </div>
  </div>
</template>

<script setup>
defineProps({
  role: {
    type: String,
    default: 'ai' // 'ai' or 'user'
  }
})
</script>

<style scoped>
.message {
  display: flex;
  margin: 0.5rem 0;
}
.message.user {
  justify-content: flex-end;
}
.message.ai {
  justify-content: flex-start;
}
.bubble {
  max-width: 70%;
  padding: 0.75rem 1rem;
  border-radius: 12px;
  background: #f1f5f9; /* ai */
  color: #1f2937;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
  word-wrap: break-word;
}
.message.user .bubble {
  background: #d1ecf1;
  color: #0f4c5c;
}
@media (max-width: 768px) {
  .bubble {
    max-width: 85%;
  }
}
</style>
