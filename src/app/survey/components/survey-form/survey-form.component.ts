import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SurveyService } from '../../services/survey.service';
import { Question } from '../../models/question.model';

@Component({
  selector: 'app-survey-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './survey-form.component.html',
  styleUrls: ['./survey-form.component.scss'],
})
export class SurveyFormComponent {
  questions: Question[];
  form: FormGroup;
  submitted = false;
  responseSummary: { answers: Record<string, string>; submittedAt: string } | null = null;

  constructor(
    private fb: FormBuilder,
    private surveyService: SurveyService,
  ) {
    this.questions = this.surveyService.getQuestions();

    const controls: { [key: string]: any } = {};
    this.questions.forEach((q) => {
      controls[q.id] = ['', q.required ? Validators.required : []];
    });

    this.form = this.fb.group(controls);
  }

  onSubmit() {
    this.submitted = true;
    if (this.form.invalid) {
      return;
    }

    const answers = Object.assign({}, this.form.value) as Record<string, 'Yes' | 'No'>;
    const payload = { answers, submittedAt: new Date().toISOString() };
    this.surveyService.submit(payload);
    this.responseSummary = payload;
  }
}
