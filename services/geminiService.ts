
import { GoogleGenAI, Type } from "@google/genai";
import { Detection } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeFrame = async (base64Image: string): Promise<Detection[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          parts: [
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: base64Image,
              },
            },
            {
              text: "Identify all visible commercial products in this image, such as clothing, handbags, shoes, accessories, or electronics. For each item, provide a bounding box in normalized coordinates (0-1000 where 0 is top/left and 1000 is bottom/right) and a direct shopping URL if possible (or a generic high-quality retailer link like Amazon, Nike, or Myntra). Return the data as a JSON array of objects.",
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              label: { type: Type.STRING, description: "Name of the product" },
              xmin: { type: Type.NUMBER, description: "Left coordinate (0-1000)" },
              ymin: { type: Type.NUMBER, description: "Top coordinate (0-1000)" },
              xmax: { type: Type.NUMBER, description: "Right coordinate (0-1000)" },
              ymax: { type: Type.NUMBER, description: "Bottom coordinate (0-1000)" },
              shoppingUrl: { type: Type.STRING, description: "Direct or relevant shopping link" },
            },
            required: ["label", "xmin", "ymin", "xmax", "ymax", "shoppingUrl"],
          },
        },
      },
    });

    const result = JSON.parse(response.text || "[]");
    return result.map((d: any, index: number) => ({
      ...d,
      id: `${Date.now()}-${index}`,
    }));
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return [];
  }
};
