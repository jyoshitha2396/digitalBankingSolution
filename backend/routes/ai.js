import dotenv from "dotenv";
dotenv.config(); // Load .env before OpenAI is initialized
console.log("DEBUG: OPENAI_API_KEY =", process.env.OPENAI_API_KEY);
import express from "express";
import OpenAI from "openai";


const router = express.Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post("/chat", async (req, res) => {
  try {
    const { prompt } = req.body;

    console.log("Prompt received:", prompt);

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });
    res.json({ reply: completion.choices[0].message.content });

  } catch (err) {
    console.error("AI error:", err);
    res.status(500).json({ error: "AI request failed" });
  }
});

export default router;