import { Routes } from '@angular/router';
import { SurveyFormComponent } from './survey/components/survey-form/survey-form.component';

export const routes: Routes = [
  { path: '', component: SurveyFormComponent },
  { path: '**', redirectTo: '' },
];
