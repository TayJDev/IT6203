import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-milestone-tracker',
  imports: [ReactiveFormsModule],
  templateUrl: './milestone-tracker.html',
  styleUrl: './milestone-tracker.css'
})
export class MilestoneTracker {
  milestoneForm = new FormGroup({
    milestoneName: new FormControl(''),
    dueDate: new FormControl(''),
    status: new FormControl('')
  });
}