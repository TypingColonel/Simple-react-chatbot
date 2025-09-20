import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: "AIzaSyDUX5FAgyqvwoq8UadSF1gC-SWCsv-ukvQ",
});

export async function getResponse(prompt: string) {
  const repsonse = ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role: "user",
        parts: [
          {
            text: prompt,
          },
        ],
      },
    ],
  });

  return (await repsonse).text;
}
