import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent {

  students = [

    {
      id: 1,
      name: 'Manav',
      course: 'Computer',
      marks: 90
    },

    {
      id: 2,
      name: 'Rahul',
      course: 'IT',
      marks: 85
    },

    {
      id: 3,
      name: 'Amit',
      course: 'AI',
      marks: 95
    }

  ];

}