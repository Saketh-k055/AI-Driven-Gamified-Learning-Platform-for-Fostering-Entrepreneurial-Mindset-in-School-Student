import cors from "cors";
import express from "express";
import fetch from "node-fetch"; 

const app = express();
const PORT = process.env.PORT || 4000;

// 🛑 CRITICAL: REPLACE THIS PLACEHOLDER KEY
const API_KEY = "AIzaSyCYvv-wfWtd2PlQK0qSpoTt821aVGHG7DA"; 
const TEXT_MODEL = "gemini-2.5-flash"; 

app.use(cors());
app.use(express.json());

app.post("/api/chatbot", async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) {
    return res.status(400).json({ error: "Missing prompt in request body" });
  }

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${TEXT_MODEL}:generateContent?key=${API_KEY}`;

  const payload = {
    contents: [
      {
        role: "user",
        parts: [{ text: prompt }], 
      },
    ],
    generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 256,
    }
  };

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Gemini API Error Response:", errText); 
      return res.status(response.status).json({ error: errText });
    }

    const json = await response.json();
    
    // ✅ NEW DEBUGGING LINE:
    // This will print the full Google response to your terminal
    console.log("Full response from Google:", JSON.stringify(json, null, 2));

    const answer = json?.candidates?.[0]?.content?.parts?.[0]?.text || "No answer from AI";
    
    res.json({ answer });
  } catch (err) {
    console.error("Error calling Gemini API:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

