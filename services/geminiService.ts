
import { GoogleGenAI, Type } from "@google/genai";
import { Member, GenerationParams } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateMemberData = async (params: GenerationParams): Promise<Member[]> => {
  const { count, theme } = params;
  
  const prompt = `Generate ${count} fake member profiles. ${theme ? `Theme: ${theme}.` : ''} 
  Requirements:
  1. id: UUID format.
  2. username: Creative and realistic English/Mix usernames.
  3. email: Standard email format.
  4. phone: Taiwan mobile format (e.g., 09xx-xxx-xxx).
  5. join_date: ISO 8601 string between 2020 and 2024.
  6. bio: A realistic personal biography in Traditional Chinese (繁體中文), at least 30 characters long.
  Ensure the data looks diverse and professional.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              username: { type: Type.STRING },
              email: { type: Type.STRING },
              phone: { type: Type.STRING },
              join_date: { type: Type.STRING },
              bio: { type: Type.STRING },
            },
            required: ["id", "username", "email", "phone", "join_date", "bio"],
          },
        },
      },
    });

    const text = response.text.trim();
    return JSON.parse(text) as Member[];
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw new Error("Failed to generate data from Gemini API.");
  }
};
