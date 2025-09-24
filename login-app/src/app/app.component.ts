import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="login-container">
      <app-login></app-login>
    </div>
  `
})
export class AppComponent {
  title = 'login-app';
}