import { GoogleGenAI, Type } from "@google/genai";
import 'dotenv/config';

const ai = new GoogleGenAI();

export async function ParseInvoice({ text }) {
    const ocr_text = String(text);

    const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash', // Fixed model name (no spaces)
        contents: `You are an expert accounting parser. Parse this raw OCR text from an invoice. Note that discount lines (like 'ΕΚΠΤ.5%...') apply directly to the product listed immediately before or after them. Map them cleanly into the requested schema:\n\n${ocr_text}`,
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
                                unit_price_with_vat: { type: Type.NUMBER },
                                unit_price_without_vat: { type: Type.NUMBER },
                                unit_of_measure: { type: Type.STRING },
                                quantity: { type: Type.NUMBER },
                                gross_amount: { type: Type.NUMBER },
                                discount_amount: { type: Type.NUMBER },
                                net_amount: { type: Type.NUMBER },
                                vat_percentage: { type: Type.STRING }
                            },
                            required: ["description", "quantity", "net_amount"]
                        }
                    }
                },
                required: ["items"]
            }
        }
    });

    console.log("Raw Gemini Output:", response.text);

    // Parse string text back into JSON object and return it
    return JSON.parse(response.text);
}