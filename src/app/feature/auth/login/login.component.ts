import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/service/auth/auth.service';
import { LoginRequest } from '../../../core/models/login-request';
import { ChangeDetectorRef } from '@angular/core';
import { routes } from '../../../app.routes';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {

  successMessage = '';
  errorMessage = '';
  isLoading = false;
  private fb = inject(FormBuilder);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);
  authService = inject(AuthService);
  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  onSubmit() {

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
      this.isLoading = true;
    const loginRequest: LoginRequest = {
      email: this.loginForm.get('email')!.value!,
      password: this.loginForm.get('password')!.value!,
    };

    this.authService.login(loginRequest).subscribe({
      next: (response) => {
        this.successMessage = 'Login Success';
        const token = response.data.token;
        // localStorage.setItem('token', token);  // shifted to authService
        this.loginForm.reset();
        this.isLoading = false;
        console.log(token);
        console.log(response);
        // const user={
        //   name:response.data.name,
        //   email:response.data.email,
        //   role:response.data.role
        // }

        // localStorage.setItem('user',JSON.stringify(user))

        this.authService.saveUser(response.data)
        this.authService.saveToken(response.data.token)

        this.router.navigate(['/dashboard']);
      },

      error: (error) => {
        this.errorMessage = error.error?.message || 'Server Error';
        this.isLoading = false;
        this.cdr.markForCheck();
        console.log(error)
      },
    });
  }
}
