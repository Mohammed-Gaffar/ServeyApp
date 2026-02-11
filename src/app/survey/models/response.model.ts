export interface SurveyResponse {
  answers: Record<string, 'Yes' | 'No'>;
  submittedAt: string;
}
