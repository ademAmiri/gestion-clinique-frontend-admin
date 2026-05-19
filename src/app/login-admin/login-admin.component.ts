import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-admin',
  templateUrl: './login-admin.component.html',
  styleUrls: ['./login-admin.component.css']
})
export class LoginAdminComponent {


username = '';
  password = '';
  errorMessage = '';
  loading = false;

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    this.loading = true;
    this.errorMessage = '';

    this.authService.login(this.username, this.password).subscribe({
      next: (response) => {
        const role = response.user.role;
        this.redirectByRole(role);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = 'Nom d\'utilisateur ou mot de passe incorrect';
      }
    });
  }

redirectByRole(role: string) {
  switch (role) {
    case 'ADMIN':
      this.router.navigate(['/dashborad']);
      break;
    default:
      this.router.navigate(['/']);
  }
  }


}
