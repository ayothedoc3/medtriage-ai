import { GoogleGenAI, Type } from "@google/genai";
import { PatientData, TriageResponse } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const triageResponseSchema = {
  type: Type.OBJECT,
  properties: {
    triageLevel: {
      type: Type.STRING,
      enum: ['EMERGENCY', 'URGENT', 'NON_URGENT'],
      description: 'The suggested triage category for the patient.',
    },
    reasoning: {
      type: Type.STRING,
      description: 'A concise explanation for the suggested triage level, based on the provided data.',
    },
    nextSteps: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
      },
      description: 'A list of recommended immediate actions or investigations for the healthcare provider.',
    },
  },
  required: ['triageLevel', 'reasoning', 'nextSteps'],
};

interface AnalysisOptions {
    data: PatientData;
    imageFile: File | null;
    useDetailedAnalysis: boolean;
}

const fileToGenerativePart = async (file: File) => {
    const base64EncodedDataPromise = new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
        reader.readAsDataURL(file);
    });
    return {
        inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
    };
};


export async function analyzePatientData(options: AnalysisOptions): Promise<TriageResponse> {
  const { data, imageFile, useDetailedAnalysis } = options;
  const modelName = useDetailedAnalysis ? 'gemini-2.5-pro' : 'gemini-2.5-flash';
  
  const systemInstruction = `You are an expert clinical decision support AI named MedTriage AI. Your purpose is to assist healthcare professionals in triaging patients based on provided symptoms and vital signs. You must not provide a definitive diagnosis. Your analysis should be based on established triage protocols (like ESI - Emergency Severity Index). Your output must be in JSON format according to the provided schema. Analyze the patient data and determine the appropriate triage level.`;

  const prompt = `
    Patient Data:
    - Age: ${data.age || 'Not provided'}
    - Sex: ${data.sex || 'Not provided'}
    - Chief Complaint / Symptoms: ${data.symptoms}
    - Heart Rate: ${data.heartRate || 'Not provided'} bpm
    - Blood Pressure: ${data.bloodPressureSystolic || 'N/A'}/${data.bloodPressureDiastolic || 'N/A'} mmHg
    - Respiratory Rate: ${data.respiratoryRate || 'Not provided'} breaths/min
    - Temperature: ${data.temperature || 'Not provided'} °C
    - SpO2: ${data.spo2 || 'Not provided'} %

    Based on this data, provide a triage assessment.
  `;

  const textPart = { text: prompt };
  const parts: any[] = [textPart];

  if (imageFile) {
      const imagePart = await fileToGenerativePart(imageFile);
      parts.push(imagePart);
      parts.push({ text: "\nAlso consider the attached image in your analysis. The image may show a physical symptom, a wound, or other relevant visual information." });
  }

  const config: any = {
      systemInstruction: systemInstruction,
      responseMimeType: 'application/json',
      responseSchema: triageResponseSchema,
      temperature: 0.2,
  };

  if (useDetailedAnalysis) {
      config.thinkingConfig = { thinkingBudget: 32768 };
  } else {
      config.tools = [{ googleSearch: {} }];
  }

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: { parts },
      config: config,
    });

    const jsonText = response.text.trim();
    const parsedResponse = JSON.parse(jsonText) as TriageResponse;

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (groundingChunks) {
        parsedResponse.groundingChunks = groundingChunks;
    }

    return parsedResponse;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get analysis from AI. Please check the input data and try again.");
  }
}