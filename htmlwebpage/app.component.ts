import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent {

  title = 'Angular Web Page';

  subjects = [
    'HTML',
    'CSS',
    'JavaScript',
    'Angular'
  ];

  showMessage = true;

}