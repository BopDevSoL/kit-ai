import { GoogleGenAI, Type } from "@google/genai";
import { Message, AIAnalysis } from "../types";

// In a real app, this key would be securely handled via backend proxy.
const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const analyzeConversation = async (
  productName: string,
  messages: Message[]
): Promise<AIAnalysis> => {
  if (!apiKey) {
    console.warn("No API Key provided. Analysis might fail or rely on mocked fallback if implemented.");
  }

  const transcript = messages
    .map((m) => `${m.sender === 'me' ? 'VENDITORE' : 'ACQUIRENTE'}: ${m.text}`)
    .join('\n');

  const prompt = `
    Sei un assistente esperto per la vendita di cucine usate e nuove.
    Analizza la seguente conversazione relativa al prodotto: "${productName}".

    Devi valutare la qualità del lead (cliente) basandoti su questi criteri:
    - IMPORTANTE: Chiede misure, chiede consegna/montaggio, chiede visita, parla di pagamento.
    - NON IMPORTANTE: "Ultimo prezzo?", ghosting, domande vaghe.

    Conversazione:
    ${transcript}

    Restituisci un JSON rigoroso.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER, description: "0-100 score of lead quality" },
            category: { type: Type.STRING, enum: ["serious_lead", "potential", "negotiator", "time_waster", "spam"] },
            summary: { type: Type.STRING, description: "Brief summary of the situation in Italian" },
            suggestedAction: { type: Type.STRING, enum: ["reply_immediately", "wait", "ignore", "archive"] },
            keyPoints: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of positive/negative signals found" },
            reasoning: { type: Type.STRING, description: "Detailed reasoning for the score" }
          },
          required: ["score", "category", "summary", "suggestedAction", "keyPoints", "reasoning"]
        }
      }
    });

    let jsonString = response.text || '{}';
    // Sanitize markdown if present
    jsonString = jsonString.replace(/^```json/g, '').replace(/^```/g, '').replace(/```$/g, '').trim();

    const result = JSON.parse(jsonString);
    return result as AIAnalysis;

  } catch (error) {
    console.error("Gemini Analysis Failed", error);
    // Fallback mainly to prevent app crash, but allow user to retry
    return {
      score: 0,
      category: 'potential',
      summary: 'Analisi fallita. Verifica la chiave API o la connessione.',
      suggestedAction: 'wait',
      keyPoints: ['Errore Sistema'],
      reasoning: 'Impossibile completare l\'analisi AI al momento.'
    };
  }
};
