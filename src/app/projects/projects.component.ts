import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  projects = [
    { title: 'Project 1', description: 'Description of project 1', link: 'https://yourproject1.com' },
    { title: 'Project 2', description: 'Description of project 2', link: 'https://yourproject2.com' },
    { title: 'Project 3', description: 'Description of project 3', link: 'https://yourproject3.com' }
  ];
}
