
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const generateItinerary = async (
  sanctuaryName: string, 
  days: number = 2, 
  budget: string = 'Mid', 
  preference: string = 'General'
) => {
  if (!API_KEY) return "Please provide an API key for AI features.";

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const prompt = `Generate a highly personalized and sustainable ${days}-day travel itinerary for ${sanctuaryName}, India. 
  
  Details:
  - Duration: ${days} days
  - Budget Category: ${budget}
  - Traveler Interests: ${preference}
  
  Include:
  1. Detailed daily schedule with timings.
  2. Sustainability tips specific to ${sanctuaryName}.
  3. Cost estimation for transport and food based on a ${budget} budget.
  
  Format the output clearly WITHOUT using any markdown symbols like ### or **. Use clean headings followed by bullet points.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to generate itinerary. Please try again later.";
  }
};

export const getSustainabilityTip = async (state: string) => {
  if (!API_KEY) return null;
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const prompt = `Give a short (2-sentence) sustainability tip specifically for a traveler visiting wildlife sanctuaries in ${state}. Focus on wildlife conservation or carbon footprint. No markdown symbols.`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text;
  } catch {
    return null;
  }
};
