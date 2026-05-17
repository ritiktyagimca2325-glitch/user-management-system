import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Login</h2>

    <form (ngSubmit)="login()">
      <input [(ngModel)]="user.username" name="username" placeholder="Username">
      <input [(ngModel)]="user.password" name="password" type="password" placeholder="Password">

      <button type="submit">Login</button>
    </form>
  `
})
export class Login {

  user = { username: '', password: '' };

  constructor(private service: AuthService, private router: Router) {}

  login() {
    this.service.login(this.user)
      .subscribe({
        next: (res) => {
          this.service.setUser(res);   
          this.router.navigate(['/']);
        },
        error: () => alert('Invalid credentials')
      });
  }
}