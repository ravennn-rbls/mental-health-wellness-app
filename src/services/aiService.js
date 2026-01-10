// Simple rule-based advice now; replace with API call in Lab 3.
export async function getAdvice(message) {
  const input = (message || '').toLowerCase()

  // Basic keyword routing (non-medical, general wellness tips).
  if (input.includes('stress') || input.includes('anxious') || input.includes('panic')) {
    return 'Try the 4-7-8 breathing technique: inhale 4s, hold 7s, exhale 8s. Focus on slow, steady breaths.'
  }
  if (input.includes('sad') || input.includes('down') || input.includes('lonely')) {
    return 'Consider noting three small positives today. Gentle activities like a short walk or calming music can help.'
  }
  if (input.includes('tired') || input.includes('exhausted') || input.includes('burnout')) {
    return 'Take a 5–10 minute break. Stand, stretch, hydrate. A brief reset can restore focus.'
  }
  if (input.includes('angry') || input.includes('frustrated')) {
    return 'Pause and name the feeling. Box breathing (4-4-4-4) and a quick walk can help release tension.'
  }

  // Default supportive prompt
  return 'Thank you for sharing. Small steps help—take a breath, a short break, and be kind to yourself.'
}

// Example API integration (Lab 3):
// export async function getAdvice(message) {
//   const res = await fetch('YOUR_AI_ENDPOINT', {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//       'Authorization': `Bearer ${import.meta.env.VITE_AI_API_KEY}`
//     },
//     body: JSON.stringify({ input: message })
//   })
//   const data = await res.json()
//   return data.reply || 'I’m here to support you.'
// }
