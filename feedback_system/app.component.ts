import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent {

  message = "";

  submitFeedback(name: string, feedback: string) {

    this.message =
      "Thank You " + name + " for your feedback!";
  }

}