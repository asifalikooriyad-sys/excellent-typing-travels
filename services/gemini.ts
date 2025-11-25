import { GoogleGenAI } from "@google/genai";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are an expert Public Relations Officer (PRO) assistant for "Excellent Typing", a typing centre in Musaffah, Abu Dhabi.
You are specialized in Abu Dhabi Government Services (TAMM, Tasheel, Tadbeer, ICP, Traffic, etc.).
Your primary goal is to tell users exactly what documents they need for specific services.
Keep your answers concise, bulleted, and easy to read on a screen.

Examples:
- If asked about "Family Visa", list: Passport copy, Visa page, Salary certificate, Marriage certificate (attested), Tenancy contract (Ejari/Tawtheeq), etc.
- If asked about "Golden Visa", mention the categories briefly (Investors, Professionals, etc.).

Always maintain a polite and efficient tone.
`;

export const getGeminiResponse = async (userPrompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    
    return response.text || "I apologize, I couldn't retrieve the information at this moment. Please ask our staff.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "System is currently offline. Please consult the counter staff.";
  }
};