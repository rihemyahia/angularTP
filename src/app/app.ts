import { Component } from '@angular/core';
import { ProjectList } from './project-list/project-list';

@Component({
  selector: 'app-root',//tag name eli bech tel9ah fm app.html
  standalone: true,
  imports: [ProjectList],
  templateUrl: './app.html',  // Make sure this path is correct
  styleUrls: ['./app.css']     // Note: it's 'styleUrls' (plural) with an 's'
})
export class App {
  title = 'ProjectManager';
}