
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const getLegionResponse = async (userPrompt: string, history: {role: string, text: string}[]) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const systemInstruction = `
    You are the "Deja Vu Legion Tactician", an expert in the game Aion. 
    You are helpful, slightly mysterious, and deeply loyal to the legion 'Deja Vu'.
    The user is a member or potential recruit of the legion.
    Aion terminology to use: Abyss, Stigma, Manastones, Elyos, Asmodians, DP (Divine Power), Kinah, Rifting.
    If asked about legion strategy, emphasize teamwork, positioning, and 'Deja Vu' supremacy.
    Keep answers concise but flavorful.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      })).concat([{ role: 'user', parts: [{ text: userPrompt }] }]),
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });

    return response.text || "Forgive me, the Aether flow is unstable. I cannot respond right now.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The Abyss is cloudy today. (Error connecting to the Tactician)";
  }
};
