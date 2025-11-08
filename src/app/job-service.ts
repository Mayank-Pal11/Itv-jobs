import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class JobService {

  apiUrl = "https://69071125b1879c890ed8b757.mockapi.io/job";

  constructor(private httpClient: HttpClient) {}

  getJobs(): Observable<any> {
    return this.httpClient.get(this.apiUrl);
  }
  
  postJob(data: {
    title: string;
    description: string;
    openings: number;
  }): Observable<any> {
    return this.httpClient.post(this.apiUrl, data);

  }

  deleteJob(jobId: string): Observable<any> {
    return this.httpClient.delete(this.apiUrl+"/"+jobId);
  }

  updateJob(id: string, data: any): Observable<any> {
  return this.httpClient.put(this.apiUrl + '/' + id, data);
}

}
