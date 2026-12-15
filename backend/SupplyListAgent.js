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
        Analyze the comprehensive retail dataset provided below for a ${supply_period}-day supply cycle.

        CRITICAL INSTRUCTIONS:
        1. Evaluate EVERY product present in the inventory/sales statistics data, not just the top 10 best sellers. 
        2. Cross-reference current stock levels with consumption velocity. If an item has low stock and is depleting fast, it must be included in the suggestions regardless of whether it is in the top 10.
        3. Use the 'top_10_products_in_sales' and 'most_sold_categories' as priority weights to adjust quantities upward, but do NOT restrict your output solely to those items.
        4. Cross-reference with 'supplied_products' history to avoid recommending items that were very recently restocked.
        5. Calculate precise, data-driven suggested supply quantities and assign priority levels (High, Medium, Low) for all items that require replenishment.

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