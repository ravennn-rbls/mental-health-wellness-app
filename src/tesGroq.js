// testGroq.js
import fetch from "node-fetch";

const API_KEY = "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";

async function testGroq() {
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
        { role: "user", content: "Hello, can you give me a supportive message?" }
      ]
    })
  });

  const result = await response.json();
  console.log("Groq raw response:", result);
}

testGroq();
