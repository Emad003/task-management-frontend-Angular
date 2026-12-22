import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AuthService } from '../../../../core/service/auth/auth.service';
import { RegisterRequest } from '../../../../core/models/register-request';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-signup-component',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './signup-component.html',
  styleUrl: './signup-component.css',
})
export class SignupComponent {
  successMessage = '';
  errorMessage = '';
  isLoading = false;

  fb = inject(FormBuilder);
  private cdr=inject(ChangeDetectorRef)
  private authService = inject(AuthService);

  signupForm: FormGroup = this.fb.group(
    {
      name: ['', [Validators.required, Validators.maxLength(100)]],

      email: ['', [Validators.required, Validators.email]],

      password: ['', [Validators.required, Validators.minLength(8)]],

      confirmPassword: ['', [Validators.required]],
    },
    {
      validators: this.passwordMatchValidator,
    },
  );

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    if (password !== confirmPassword) return { passwordMismatch: true };
    return null;
  }

  onSubmit() {  

    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();

      return;
    }

  this.successMessage = '';
  this.errorMessage = '';
  this.isLoading = true;
    
    const request: RegisterRequest = {
      name: this.signupForm.get('name')?.value,
      email: this.signupForm.get('email')?.value,
      password: this.signupForm.get('password')?.value,
    };

    this.authService.register(request).subscribe({
      next: (response) => {
        this.successMessage="Registration Success";
        this.signupForm.reset();
        this.isLoading=false;
      },
      error: (error) => {
        //FOR GENETAL ERROR
      //  this.errorMessage=error.error?.message || 'Something Went Wrong'
      //  FOR FIELD SPEICIFC ERROR
      this.errorMessage=error.error?.data?.email || error.error?.message || 'Something Went Wrong'
       console.log(this.errorMessage)
       this.cdr.markForCheck()
       this.isLoading=false
      },
    });
  }
}
