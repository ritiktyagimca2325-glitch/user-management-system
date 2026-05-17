import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Create Account</h2>

    <form (ngSubmit)="register()">
      <input [(ngModel)]="user.username" name="username" placeholder="Username" required>
      <input [(ngModel)]="user.password" name="password" type="password" placeholder="Password" required>

      <button type="submit">Register</button>
    </form>
  `
})
export class Register {

  user = { username: '', password: '' };

  constructor(private service: AuthService, private router: Router) {}

  register() {
    this.service.register(this.user)
      .subscribe({
        next: () => {
          alert('Account Created Successfully');
          
          // ✅ REDIRECT TO LOGIN
          this.router.navigate(['/login']);
        },
        error: () => {
          alert('Registration Failed');
        }
      });
  }
}