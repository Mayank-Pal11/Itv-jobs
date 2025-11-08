import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Jobs } from './jobs/jobs';
import { Navbar } from './navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Jobs, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'itv-jobs';
}
