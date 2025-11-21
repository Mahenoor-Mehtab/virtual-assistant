import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY
});

export async function generateAIResponse(prompt) {
  const safePrompt = prompt.slice(0, 1000); // input limit

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
     contents: [{ parts: [{ text: safePrompt }] }],
  generationConfig: {
    maxOutputTokens: 30,
  }
  }
);


 let result = response.candidates[0].content.parts[0].text;
  
 
  let words = result.split(' ').slice(0, 20).join(' ');
  
  return words;
}


