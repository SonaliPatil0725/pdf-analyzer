import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function analyzePdf(pdfBuffer: Buffer) {
  const base64Pdf = pdfBuffer.toString("base64");

  const prompt = `
Analyze the attached PDF and return ONLY valid JSON.

Format:

{
  "documentType": "",
  "title": "",
  "authors": "",
  "summary": "",
  "keyTakeaway": ""
}

Rules:
- Return only JSON.
- Do not use markdown.
- Do not add explanations.
`;

  console.log("API KEY LOADED:", process.env.GEMINI_API_KEY);
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        inlineData: {
          mimeType: "application/pdf",
          data: base64Pdf,
        },
      },
      {
        text: prompt,
      },
    ],
  });

  console.log("Gemini Response:");
  console.log(response.text);
  return response.text;
}