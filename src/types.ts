export interface ClinicalData {
  age: number | '';
  sex: string;
  chestPainType: string;
  restingBP: number | '';
  cholesterol: number | '';
  fastingBS: boolean;
  restingECG: string;
  maxHR: number | '';
  exerciseAngina: boolean;
}

export interface AssessmentResult {
  riskLevel: 'Low' | 'Moderate' | 'High';
  summary: string;
  keyFactors: string[];
  recommendations: string[];
  dietTips: string[];
  exerciseTips: string[];
}

export interface AssessmentHistoryItem {
  id: string;
  date: string;
  result: AssessmentResult;
}

export interface VitalsData {
  time: string;
  heartRate: number;
  sysBP: number;
  diaBP: number;
  spO2: number;
}
