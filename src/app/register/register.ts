import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class RegisterComponent {
  user = {
    userName: '',
    email: '',
    password: '',
  };

  constructor(private auth: AuthService, private router: Router) {}

  registerUser() {
    this.auth.register(this.user).subscribe({
      next: (res:any) => {
        this.router.navigate(['/login']);
      },
      error: () => {
        alert('Registration failed');
      },
    });
  }
}
