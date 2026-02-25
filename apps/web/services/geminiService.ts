
import { GoogleGenAI, Type } from "@google/genai";
import { Listing } from "../types";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getListingInsights = async (listing: Listing, query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Listing Data: ${JSON.stringify(listing)}\n\nUser Question: ${query}`,
      config: {
        systemInstruction: "You are a factual real estate assistant. Your goal is to provide accurate information based ONLY on the provided listing data. Do not use external knowledge or make things up. If information is not in the data, state that clearly. Maintain 0% creativity and 100% accuracy.",
        temperature: 0,
      }
    });
    // The response.text is a property, not a function.
    return response.text;
  } catch (error) {
    console.error("AI Insight Error:", error);
    return "I'm sorry, I couldn't retrieve information for this listing at the moment.";
  }
};

export const generateLeads = async (currentMarketTrends: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Market Trends: ${currentMarketTrends}`,
      config: {
        systemInstruction: "You are a lead generation specialist for real estate. Analyze the market trends and generate 3 potential lead personas that an agent should target right now. Return results as a structured JSON list.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              interest: { type: Type.STRING },
              potentialScore: { type: Type.NUMBER },
              strategy: { type: Type.STRING }
            }
          }
        }
      }
    });
    // The response.text is a property, not a function.
    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Lead Generation Error:", error);
    return [];
  }
};
