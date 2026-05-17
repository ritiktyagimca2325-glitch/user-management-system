import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar
{

  constructor(private auth: AuthService, private router: Router) {}

  logout() 
  {
    this.auth.logout();           
    this.router.navigate(['/login']);  
  }
}