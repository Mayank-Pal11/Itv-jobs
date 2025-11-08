import { Component } from '@angular/core';
import { JobService } from '../job-service';
import { JsonPipe, NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-jobs',
  imports: [NgFor, NgIf],
  templateUrl: './jobs.html',
  styleUrl: './jobs.css',
})
export class Jobs {

  jobs: any = [];
  isLoading = false;
  hasError = false;

  constructor(private jobService: JobService,private router: Router) {
    this.isLoading = true;
    this.jobService.getJobs().subscribe({
      next: (data) => {
        this.jobs = data;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.hasError = true;
      }
    })
  }

  editJob(id:string,title: string,description: string,openings: number) {
    this.router.navigate(['/edit-job'], {
       state: { 
        id,
        title, 
        description,
        openings
         } 
        }
      );


   // this.router.navigate(['/edit-job',title,description,openings]);


    // this.router.navigate(['/edit-job'], {
    //   state: {
    //     title,
    //     description,
    //     openings
    //   }
    // }) 
  }

  deleteJob(jobId: string) {
    this.isLoading = true;
    this.jobService.deleteJob(jobId).subscribe({
      next: () => {
        this.jobs = this.jobs.filter((job: any) => {
          return job.id!= jobId;
        })
        this.isLoading = false;
      },
      error: () => {
        alert("Something went wrong!");
        this.isLoading = false;
      }
    })
  }

}
