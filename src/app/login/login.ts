import { Component } from '@angular/core';
import { AuthService } from '../services/auth';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html',
  imports: [FormsModule],
})
export class LoginComponent {
  user = {
    email: '',
    password: '',
  };

  constructor(private auth: AuthService, private router: Router) {}

  loginUser() {
    this.auth.login(this.user).subscribe({
      next: (res: any) => {
        this.auth.saveToken(res.token);
        this.router.navigate(['/home']);
      },
      error: () => alert('Login Failed'),
    });
  }
}
