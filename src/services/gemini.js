import { GoogleGenAI } from "@google/genai";

// Initialize client with API key from .env
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

/**
 * Generate content using Gemini AI
 * @param {string} prompt
 * @returns {string} generated text
 */
async function generateContent(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt
    });

    // Some SDKs return response.text or response.contents[0].text
    return response.text || response.contents?.[0]?.text || "";
  } catch (error) {
    console.error("Gemini AI error:", error.message);
    throw new Error("Failed to generate content with Gemini AI");
  }
}

/**
 * Refine existing text for readability
 * @param {string} text
 * @returns {string} refined text
 */
async function refineText(text) {
  const prompt = `Summarize this website content in 2-3 sentences or less for better readability : ${text}`;
  return await generateContent(prompt);
}

// Export both functions
export const GeminiService = {
  generateContent,
  refineText
};
