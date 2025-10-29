export enum TriageLevel {
  EMERGENCY = 'EMERGENCY',
  URGENT = 'URGENT',
  NON_URGENT = 'NON-URGENT',
}

export interface PatientData {
  age: string;
  sex: 'Male' | 'Female' | 'Other' | '';
  symptoms: string;
  heartRate: string;
  bloodPressureSystolic: string;
  bloodPressureDiastolic: string;
  respiratoryRate: string;
  temperature: string;
  spo2: string;
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface TriageResponse {
  triageLevel: TriageLevel;
  reasoning: string;
  nextSteps: string[];
  groundingChunks?: GroundingChunk[];
}