
import { GoogleGenAI } from "@google/genai";

// Initialize the Google GenAI client using a named parameter with the API key from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Sends a prompt to the Gemini model and returns the text response.
 * Uses gemini-3-flash-preview for basic text tasks in Mongolian.
 */
export async function askAssistant(prompt: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "You are a Mongolian travel assistant for M-Uber app. Answer in Mongolian language. Be helpful and polite. Recommend places in Ulaanbaatar and surrounding areas. Keep answers concise.",
      },
    });
    // Directly access the .text property of the GenerateContentResponse object.
    return response.text || "Уучлаарай, хариулт авахад алдаа гарлаа.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Сервертэй холбогдоход алдаа гарлаа.";
  }
}
