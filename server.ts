import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoints
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: "Gemini API key is not configured." });
      }

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const systemPrompt = `You are CardioAI, a highly advanced, empathetic, and knowledgeable cardiovascular health assistant.
You help users understand their heart health, explain medical terms, provide diet/exercise tips, and answer questions.
Keep answers concise, easy to understand for non-medical professionals, and always remind them to consult a real doctor for serious concerns.`;

      const formattedMessages = messages.map((msg: any) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: formattedMessages,
        config: {
          systemInstruction: systemPrompt,
        }
      });

      const text = response.text;
      res.json({ text });
    } catch (error) {
      console.error("Error in chat API:", error);
      res.status(500).json({ error: "Failed to generate chat response." });
    }
  });

  app.post("/api/assess-risk", async (req, res) => {
    try {
      const {
        age,
        sex,
        chestPainType,
        restingBP,
        cholesterol,
        fastingBS,
        restingECG,
        maxHR,
        exerciseAngina,
      } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: "Gemini API key is not configured." });
      }

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

      const prompt = `
        You are a highly advanced AI Medical Assistant specializing in cardiology.
        Review the following patient clinical parameters and provide an assessment of their heart disease risk.
        Do NOT provide a definitive diagnosis, as you are an AI, but highlight potential risk factors, offer a qualitative risk level (Low, Moderate, High), and suggest general lifestyle or medical follow-up recommendations.

        Patient Data:
        - Age: ${age}
        - Sex: ${sex}
        - Chest Pain Type: ${chestPainType}
        - Resting Blood Pressure: ${restingBP} mm Hg
        - Serum Cholesterol: ${cholesterol} mg/dl
        - Fasting Blood Sugar > 120 mg/dl: ${fastingBS ? "Yes" : "No"}
        - Resting ECG Results: ${restingECG}
        - Maximum Heart Rate Achieved: ${maxHR} bpm
        - Exercise Induced Angina: ${exerciseAngina ? "Yes" : "No"}

        Respond in JSON format with the following structure exactly:
        {
          "riskLevel": "Low" | "Moderate" | "High",
          "summary": "A 2-3 sentence summary of the risk profile.",
          "keyFactors": ["Factor 1", "Factor 2", "Factor 3"],
          "recommendations": ["Recommendation 1", "Recommendation 2", "Recommendation 3"],
          "dietTips": ["Diet Tip 1", "Diet Tip 2"],
          "exerciseTips": ["Exercise Tip 1", "Exercise Tip 2"]
        }
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const text = response.text;
      if (!text) {
        throw new Error("Empty response from Gemini");
      }

      res.json(JSON.parse(text));
    } catch (error) {
      console.error("Error calling Gemini API:", error);
      res.status(500).json({ error: "Failed to generate risk assessment." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
