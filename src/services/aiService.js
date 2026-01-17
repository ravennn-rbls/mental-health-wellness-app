import { fallbackMessages } from './fallbackMessages'

// ⚠️ In a real app, use environment variables (import.meta.env.VITE_GROQ_API_KEY)
const API_KEY = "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" // Replace with your Groq API Key



export async function getAiMessage(prompt, offlineMode = false) {
  try {
    if (offlineMode) {
      return fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)]
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama3-8b-8192",
        messages: [
          { role: "system", content: "You are a supportive mental health companion." },
          { role: "user", content: prompt }
        ]
      })
    })

    const result = await response.json()

    if (result.choices && result.choices[0]?.message?.content) {
      return result.choices[0].message.content
    }

    throw new Error("Invalid AI response")
  } catch (error) {
    console.warn("AI API failed, using fallback:", error)
    return fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)]
  }
}
