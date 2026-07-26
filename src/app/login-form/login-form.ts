import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { UserApiService } from '../user-api-service';
import { AuthService } from '../auth';

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login-form.html',
  styleUrl: './login-form.scss'
})
export class LoginForm {
  email = '';
  password = '';

  isLoggingIn = false;
  loginError = '';

  constructor(
    private userApiService: UserApiService,
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      Object.values(form.controls).forEach((control) => control.markAsTouched());
      return;
    }

    this.isLoggingIn = true;
    this.loginError = '';

    this.userApiService.getAllUsers().subscribe((users) => {
      const matchedUser = users.find((user) => user.email === this.email);

      if (matchedUser && matchedUser.password === this.password) {
        this.authService.login(matchedUser);
        this.router.navigate(['/dashboard']);
      } else {
        this.loginError = 'Invalid email or password.';
      }

      this.isLoggingIn = false;
    });
  }
}