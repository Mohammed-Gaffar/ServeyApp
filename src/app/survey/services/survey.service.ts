import { Injectable } from '@angular/core';
import { Question } from '../models/question.model';
import { SurveyResponse } from '../models/response.model';

@Injectable({ providedIn: 'root' })
export class SurveyService {
  getQuestions(): Question[] {
    return [
      { id: 'q1', text: 'Do you find our product easy to use?', required: true },
      { id: 'q2', text: 'Would you recommend our product to others?', required: true },
      { id: 'q3', text: 'Is the documentation helpful?', required: true },
      { id: 'q4', text: 'Did you encounter any bugs?', required: true },
      { id: 'q5', text: 'Would you use our product again?', required: true },
    ];
  }

  submit(response: SurveyResponse) {
    console.log('Survey submitted:', response);
  }
}
