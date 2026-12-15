import { GoogleGenAI, Type } from "@google/genai";
import 'dotenv/config';

const ai = new GoogleGenAI();

export async function ParseInvoice({ text, availableCategories }) {
    const ocr_text = String(text);

    const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: `You are an expert inventory accountant. Parse this raw OCR invoice text. 
        For each product, you MUST match it to the most appropriate category from this exact allowed list: 
        ${JSON.stringify(availableCategories)}

        Raw OCR Text:
        ${ocr_text}`,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    items: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                barcode: { type: Type.STRING },
                                description: { type: Type.STRING },
                                quantity: { type: Type.NUMBER },
                                unit_of_measure: { type: Type.STRING },
                                net_amount: { type: Type.NUMBER },
                                // Force Gemini to return a category matching your database
                                matched_category: {
                                    type: Type.STRING,
                                    description: "Must be chosen from the provided allowed categories list"
                                },
                                category_id: {
                                    type: Type.NUMBER,
                                    description: 'The ID of matched category from the provided allowed categories list'
                                }
                            },
                            required: ["description", "quantity", "matched_category"]
                        }
                    }
                },
                required: ["items"]
            }
        }
    });

    return JSON.parse(response.text);
}