import { Component } from '@angular/core';
import { ReactiveFormsModule, Validators ,FormGroup,FormControl} from '@angular/forms';
import { JobService } from '../job-service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-job',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-job.html',
  styleUrl: './add-job.css',
})
export class AddJob {

  jobForm: any;
  isLoading: boolean = false;
  

  constructor(private jobsService: JobService , private router: Router) {  
    this.jobForm = new FormGroup({  
      title: new FormControl('', [Validators.required,Validators.minLength(2)]),  
      description: new FormControl('', [Validators.required,Validators.minLength(3)]),  
      openings: new FormControl('0', [Validators.required,Validators.min(1)])  
    })
  }

  submit() {
    if (this.jobForm.valid) {
      this.isLoading = true
      this.jobsService.postJob(this.jobForm.value).subscribe({

        next: () => {
          this.router.navigate(['home']);
          this.isLoading = false;
      },
      error: () => {
        alert("Something went wrong!");
        this.isLoading = false;
      }
    })
    
    } else {
      alert("Data is invalid");
    }
  }
}
