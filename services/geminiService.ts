import { GoogleGenAI, Type } from "@google/genai";
import { CaseData, DEFAULT_CASE } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

export const extractCaseData = async (rawText: string): Promise<Partial<CaseData>> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `You are a legal assistant. Extract information for a "Lawyer Investigation Order Application" (律师调查令申请书) from the text.
      
      Target Fields:
      - Client Info: Name, Gender, Ethnicity, Birth Date (YYYY-MM-DD), Address, ID Card No.
      - Lawyer Info: Name, License No., Phone, Firm Name (Extract up to 2 lawyers).
      - Target (Investigation Subject): Company name (e.g., Alipay, Bank).
      - Target Person (Subject of Execution): Name, ID Card No.
      - Case Info: Case Number ((xxxx) xxxx No. x), Court Name.
      - Request Details: Date Range, Specific items to investigate (e.g., bank flow, balance).

      Text to process:
      "${rawText}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            clientName: { type: Type.STRING },
            clientGender: { type: Type.STRING, enum: ['男', '女'] },
            clientEthnicity: { type: Type.STRING },
            clientDob: { type: Type.STRING, description: "YYYY-MM-DD format" },
            clientAddress: { type: Type.STRING },
            clientId: { type: Type.STRING },
            lawyer1Name: { type: Type.STRING },
            lawyer1Phone: { type: Type.STRING },
            lawyer1License: { type: Type.STRING },
            lawyer1Firm: { type: Type.STRING },
            lawyer2Name: { type: Type.STRING },
            lawyer2Phone: { type: Type.STRING },
            lawyer2License: { type: Type.STRING },
            investigationTarget: { type: Type.STRING, description: "The company/entity being investigated" },
            targetPersonName: { type: Type.STRING, description: "The person being investigated" },
            targetPersonId: { type: Type.STRING },
            caseNumber: { type: Type.STRING },
            courtName: { type: Type.STRING },
            dateStart: { type: Type.STRING },
            dateEnd: { type: Type.STRING },
            requestItems: { type: Type.STRING }
          }
        }
      }
    });

    const extracted = JSON.parse(response.text || '{}');
    
    // Map flat extracted structure back to our complex CaseData structure
    const newData: Partial<CaseData> = {
      ...DEFAULT_CASE, // Start with defaults to be safe
      ...extracted,
      lawyers: []
    };

    if (extracted.lawyer1Name) {
      newData.lawyers?.push({
        name: extracted.lawyer1Name,
        phone: extracted.lawyer1Phone || '',
        licenseNo: extracted.lawyer1License || '',
        firm: extracted.lawyer1Firm || ''
      });
    }
    
    if (extracted.lawyer2Name) {
      newData.lawyers?.push({
        name: extracted.lawyer2Name,
        phone: extracted.lawyer2Phone || '',
        licenseNo: extracted.lawyer2License || '',
        firm: extracted.lawyer1Firm || '' // Assume same firm if not specified
      });
    }

    return newData;
  } catch (error) {
    console.error("Gemini extraction failed", error);
    throw error;
  }
};