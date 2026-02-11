import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SurveyFormComponent } from './survey/components/survey-form/survey-form.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SurveyFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('ServeyApp');
}
