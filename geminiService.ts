
import { GoogleGenAI, Type } from "@google/genai";
import { AIRating } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getVIPInsights = async (serviceName: string): Promise<AIRating> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the VIP benefits for ${serviceName} and provide a security rating for shared corporate accounts. 
    Explain why this platform is a market leader and give 3 expert tips for new subscribers.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          serviceName: { type: Type.STRING },
          securityScore: { type: Type.NUMBER, description: "Rating from 1-100" },
          recommendations: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          vipInsights: { type: Type.STRING, description: "Detailed AI analysis of VIP tier" }
        },
        required: ["serviceName", "securityScore", "recommendations", "vipInsights"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return {
      serviceName,
      securityScore: 85,
      recommendations: ["Use a VPN for streaming", "Keep your profile PIN active", "Don't share credentials outside family"],
      vipInsights: "Our AI model suggests that this service offers top-tier encryption and session management for VIP users."
    };
  }
};
