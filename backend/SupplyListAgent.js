import { GoogleGenAI, Type } from "@google/genai";
import 'dotenv/config';

const ai = new GoogleGenAI();

export async function SupplyListAgent({ supply_period, previous_sold_units, top_10_products_in_sales
    , most_sold_categories, sold_products_statistics, supplied_products }) {

    const inventoryPayload = {
        supply_period,
        previous_sold_units,
        top_10_products_in_sales,
        most_sold_categories,
        sold_products_statistics,
        supplied_products
    };

    const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: `You are an expert supply chain analyst and automated inventory manager. 
        Analyze the comprehensive retail dataset provided below. 

        Your objectives:
        1. Compare current sales statistics against previous period sold units to determine consumption velocity trends (rising, stable, or declining demand).
        2. Give absolute restock priority to items featured in the top 10 best sellers and top-performing categories.
        3. Cross-reference with supplied products history to ensure you don't recommend redundant or premature reorders.
        4. Calculate precise, data-driven suggested supply quantities and assign priority levels (High, Medium, Low) for each item requiring replenishment.

        Dataset Context:
        ${JSON.stringify(inventoryPayload, null, 2)}`,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    suggestions: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                barcode: { type: Type.STRING },
                                product_name: { type: Type.STRING },
                                current_stock: { type: Type.NUMBER },
                                recommended_quantity: { type: Type.NUMBER },
                                priority_level: {
                                    type: Type.STRING,
                                    description: "Must be 'High', 'Medium', or 'Low'"
                                },
                                justification: {
                                    type: Type.STRING,
                                    description: "Detailed business reason citing sales velocity, top 10 status, or inventory depletion rate."
                                }
                            },
                            required: ["product_name", "recommended_quantity", "priority_level", "justification"]
                        }
                    }
                },
                required: ["suggestions"]
            }
        }
    });

    return JSON.parse(response.text);
}