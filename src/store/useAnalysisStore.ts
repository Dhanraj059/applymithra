import { create } from "zustand";

export interface UpdatedResumePreview {
  skillsAdditions: string[];
  experienceAdditions: string[];
}

export interface AnalysisResult {
  matchScore: number;
  atsScore: number;
  recommendation: string;
  matchingSkills: string[];
  safelyAddedSkills: string[];
  missingSkills: string[];
  alignedResponsibilities: string[];
  recruiterRiskLevel: string;
  recruiterRiskSummary: string;
  updatedResumePreview: UpdatedResumePreview;
}

interface AnalysisStore {
  result: AnalysisResult | null;
  setResult: (result: AnalysisResult) => void;
  clearResult: () => void;
}

export const useAnalysisStore = create<AnalysisStore>((set) => ({
  result: null,
  setResult: (result) => set({ result }),
  clearResult: () => set({ result: null }),
}));