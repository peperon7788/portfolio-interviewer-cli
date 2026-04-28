export interface RepoAnalysis {
  readmeContent: string;
  packageJson: any;
  fileStructure: string[];
  jobDescription?: string;
}

export interface InterviewReport {
  questions: string[];
  strengths: string[];
  weaknesses: string[];
  readmeSuggestions: string;
  introduction: string;
}
