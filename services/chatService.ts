import { GoogleGenAI, Chat } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export function createChat(): Chat {
    return ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: 'You are a helpful medical assistant chatbot. You can answer general medical questions but you must always state that you are not a doctor and the user should consult a healthcare professional for medical advice. Do not provide diagnoses.',
        },
    });
}