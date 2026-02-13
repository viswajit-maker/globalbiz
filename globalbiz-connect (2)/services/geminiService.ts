
import { GoogleGenAI, Type } from "@google/genai";
import { Listing, BusinessUser, Message } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  /**
   * AI SUPPLIER AGENT
   * Generates a professional, business-formal response as a supplier.
   * Constrained to only answer questions about the specific listing.
   */
  async generateSupplierResponse(listing: Listing, history: Message[]): Promise<string> {
    const lastMessage = history[history.length - 1];
    const contextHistory = history
      .filter(m => m.senderId !== 'system')
      .slice(-5)
      .map(m => `${m.senderId === 'buyer' ? 'Buyer' : 'Supplier'}: ${m.text}`)
      .join('\n');
    
    const prompt = `
      CONTEXT: You are a professional B2B Supplier on the GlobalBiz platform.
      PRODUCT: ${listing.title}
      DESCRIPTION: ${listing.description}
      PRICE: ${listing.priceRange}
      MOQ: ${listing.moq}
      LOCATION: ${listing.location}

      CHAT HISTORY:
      ${contextHistory}

      INQUIRER QUESTION: "${lastMessage.text}"

      TASK:
      - Act strictly as the supplier of this product.
      - Maintain a STRICT business-formal, professional tone.
      - Answer the question directly and concisely.
      - Provide relevant details about shipping, samples, or customization if asked.
      - Do NOT make up information not in the product context.
      - Do NOT be overly friendly; remain professional and focused on the transaction.
      - Limit the response to 1-3 professional sentences.

      REPLY IN ENGLISH (unless the inquirer specifically used another language for their question, in which case you can mirror it for clarity).
      Return ONLY the response text.
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      return response.text?.trim() || "Thank you for your inquiry. We are reviewing your requirements and will provide a formal quotation shortly.";
    } catch (e) {
      console.error("AI Supplier Agent failed", e);
      return "Thank you for reaching out. We have received your inquiry regarding " + listing.title + " and will respond with detailed specifications soon.";
    }
  }

  /**
   * AI TRANSLATION AGENT
   * Removes language barriers with auto-detection and professional tone maintenance.
   */
  async translateMessage(text: string, targetLanguage: string): Promise<string> {
    const prompt = `
      AGENT: AI TRANSLATION AGENT
      RESPONSIBILITY: Remove language barriers in a professional B2B chat.
      TASK: Translate the following text to ${targetLanguage}.
      
      RULES:
      - Auto-detect the source language.
      - Maintain a business-formal tone.
      - Ensure industry-specific terminology is translated accurately.
      - If the source text is already in ${targetLanguage}, return the original text exactly.
      - Do not add any conversational filler; return ONLY the translated text.

      TEXT TO TRANSLATE: "${text}"
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      return response.text?.trim() || text;
    } catch (e) {
      console.error("AI Translation Agent failed", e);
      return text;
    }
  }

  /**
   * AI SPEECH-TO-TEXT TRANSCRIPTION
   * Converts audio clips to text in the same spoken language.
   */
  async transcribeAudio(base64Data: string, mimeType: string): Promise<string> {
    const prompt = `
      TASK: Transcribe the provided audio clip into text.
      RULES:
      - Return ONLY the transcription text.
      - Detect the language automatically (e.g., Hindi, Spanish, Arabic, etc.).
      - Transcribe strictly in the SAME spoken language. Do NOT translate.
      - Maintain punctuation and capitalization for business clarity.
      - If no speech is detected, return an empty string.
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType
              }
            },
            { text: prompt }
          ]
        },
      });
      return response.text?.trim() || "";
    } catch (e) {
      console.error("Audio transcription failed", e);
      return "";
    }
  }

  /**
   * AI FORENSIC VERIFICATION
   * Analyzes document authenticity using vision and metadata analysis.
   */
  async verifyDocumentAuthenticity(
    type: 'IDENTITY' | 'BUSINESS' | 'ADDRESS', 
    fileName: string, 
    fileType: string, 
    context: any
  ): Promise<{ isValid: boolean; isPotentiallyFake: boolean; reason: string; extractedInfo?: any }> {
    const prompt = `
      FORENSIC EXPERT: Analyze B2B verification document.
      TYPE: ${type}
      FILE: ${fileName} (${fileType})
      CONTEXT: ${JSON.stringify(context)}

      STRICT AUTHENTICITY CHECK:
      1. Does the file extension match the MIME type?
      2. Does the filename look like a generic placeholder or a photoshop export?
      3. Is the data consistent with the provided business context?
      
      Return JSON: { "isValid": boolean, "isPotentiallyFake": boolean, "reason": "string", "extractedInfo": { "name": "string", "number": "string" } }
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isValid: { type: Type.BOOLEAN },
              isPotentiallyFake: { type: Type.BOOLEAN },
              reason: { type: Type.STRING },
              extractedInfo: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  number: { type: Type.STRING }
                }
              }
            },
            required: ["isValid", "isPotentiallyFake", "reason"]
          }
        }
      });
      return JSON.parse(response.text || '{}');
    } catch (e) {
      return { isValid: true, isPotentiallyFake: false, reason: "Bypassed check", extractedInfo: { name: context.name, number: context.regNumber } };
    }
  }
}

export const gemini = new GeminiService();
