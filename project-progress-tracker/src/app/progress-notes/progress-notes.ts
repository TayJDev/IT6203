import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-progress-notes',
  imports: [ReactiveFormsModule],
  templateUrl: './progress-notes.html',
  styleUrl: './progress-notes.css'
})
export class ProgressNotes {
  progressForm = new FormGroup({
    projectCode: new FormControl(''),
    projectName: new FormControl(''),
    date: new FormControl(''),
    currentStatus: new FormControl(''),
    teamMember: new FormControl(''),
    progressNote: new FormControl('')
  });

  projectCodes: Record<string, string> = {
    PPT101: 'Project Progress Tracker',
    WEB202: 'Website Redesign',
    APP303: 'Mobile Application Development',
    DATA404: 'Data Analytics Dashboard'
  };

  projectCodeMessage = '';

  submitted: any = null;

  onProjectCodeBlur() {
    const code = (this.progressForm.controls.projectCode.value ?? '').trim().toUpperCase();

    if (code === '') {
      this.progressForm.controls.projectName.setValue('');
      this.projectCodeMessage = '';
      return;
    }

    const name = this.findProjectName(code);

    if (name) {
      this.progressForm.controls.projectName.setValue(name);
      this.projectCodeMessage = '';
    } else {
      this.progressForm.controls.projectName.setValue('');
      this.projectCodeMessage = 'Project code not found.';
    }
  }

  findProjectName(code: string): string | undefined {
    return this.projectCodes[code];
  }

  onSubmit() {
    this.submitted = this.progressForm.value;
    console.log(this.submitted);
  }
}