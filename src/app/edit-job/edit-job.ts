import { Component, } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ReactiveFormsModule, Validators ,FormGroup,FormControl} from '@angular/forms';
import { JobService } from '../job-service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-edit-job',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './edit-job.html',
  styleUrl: './edit-job.css',
})
export class EditJob {
   jobId = '';
  title: string = '';
  description: string = '';
  openings: number = 0;

  constructor(private router:Router, private jobService: JobService) {
    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras?.state as any;

    if (state) {
      this.jobId = state.id;
      this.title = state.title;
      this.description = state.description;
      this.openings = state.openings;
    }
  }
     updateJob() {
    const updatedJob = {
      title: this.title,
      description: this.description,
      openings: this.openings
    };
    
    this.jobService.updateJob(this.jobId, updatedJob).subscribe({
      next: () => {
        alert('Job updated successfully!');
        this.router.navigate(['/jobs']);
      },
      error: () => {
        alert('Something went wrong while updating!');
      }
    });

    //Query Params Approach

    // this.title = this.route.snapshot.queryParamMap.get('title') || "";
    // this.description = this.route.snapshot.queryParamMap.get('description') || "";
    // this.openings = Number(this.route.snapshot.queryParamMap.get('openings')) || 0;


    //Route Params Approach
    // this.title = this.route.snapshot.paramMap.get('title') || "";
    // this.description = this.route.snapshot.paramMap.get('description') || "";
    // this.openings = Number(this.route.snapshot.paramMap.get('openings')) || 0;

    // console.log(history);

    // this.title =history.state.title || "";
    // this.description =history.state.description || "";
    // this.openings = Number(history.state.openings) || 0;
  }

}
