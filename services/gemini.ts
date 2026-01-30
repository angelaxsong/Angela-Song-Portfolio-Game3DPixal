
import { GoogleGenAI } from "@google/genai";

// Function to get creative technical insights using Gemini API
export const getCreativeInsight = async (topic: string) => {
  // Always initialize GoogleGenAI with the API key directly from process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `As a creative technical director for a high-end WebGL studio, provide a short (2-sentence) creative insight or technical stack recommendation for the following project concept: "${topic}". Focus on immersive technologies, shaders, and performance. Keep it professional and futuristic.`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });
    // Access the .text property directly to retrieve the generated string
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    // Provide a graceful fallback insight if the service is unavailable
    return "The future of the web is real-time. We recommend a stack centered around React-Three-Fiber and custom GLSL shaders for maximum impact.";
  }
};
