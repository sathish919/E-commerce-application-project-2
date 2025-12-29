
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
  }

  async getRecommendations(userQuery: string, products: Product[]) {
    const productsContext = products.map(p => ({
      id: p.id,
      name: p.name,
      category: p.category,
      description: p.description,
      price: p.price
    }));

    const prompt = `
      You are an expert shopping assistant for NexusStore. 
      The user is looking for: "${userQuery}".
      Based on the provided product list, recommend up to 3 most relevant products.
      Provide a helpful, friendly explanation for each recommendation.
      
      Product List: ${JSON.stringify(productsContext)}
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              recommendations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    productId: { type: Type.STRING },
                    reasoning: { type: Type.STRING }
                  },
                  required: ["productId", "reasoning"]
                }
              },
              assistantMessage: { type: Type.STRING }
            },
            required: ["recommendations", "assistantMessage"]
          }
        }
      });

      return JSON.parse(response.text);
    } catch (error) {
      console.error("Gemini recommendation error:", error);
      return { 
        recommendations: [], 
        assistantMessage: "I'm having trouble accessing my database right now, but I'd love to help you browse our collections!" 
      };
    }
  }
}

export const geminiService = new GeminiService();
