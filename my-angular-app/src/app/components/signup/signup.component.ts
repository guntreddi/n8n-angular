import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, SignupRequest } from '../../services/auth.service';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {
  signupForm!: FormGroup;
  loading = false;
  errorMessage = '';
  successMessage = '';
  hidePassword = true;
  hideConfirmPassword = true;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.signupForm = this.formBuilder.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
    } else {
      if (confirmPassword?.errors?.['passwordMismatch']) {
        delete confirmPassword.errors['passwordMismatch'];
        if (Object.keys(confirmPassword.errors).length === 0) {
          confirmPassword.setErrors(null);
        }
      }
    }
    return null;
  }

  get f() {
    return this.signupForm.controls;
  }

  onSubmit(): void {
    // if (this.signupForm.invalid) {
    //   return;
    // }

    // this.loading = true;
    // this.errorMessage = '';
    // this.successMessage = '';

    // const signupData: SignupRequest = {
    //   username: this.signupForm.value.username,
    //   email: this.signupForm.value.email,
    //   password: this.signupForm.value.password
    // };

    // this.authService.signup(signupData).subscribe({
    //   next: (response) => {
    //     this.loading = false;
    //     if (response.success) {
    //       this.successMessage = 'Account created successfully! Please login with your credentials.';
    //       setTimeout(() => {
    //         this.router.navigate(['/login']);
    //       }, 2000);
    //     } else {
    //       this.errorMessage = response.message || 'Signup failed. Please try again.';
    //     }
    //   },
    //   error: (error) => {
    //     this.loading = false;
    //     this.errorMessage = 'Signup failed. Please try again later.';
    //     console.error('Signup error:', error);
    //   }
    // });
  }

  navigateToLogin(): void {
    this.router.navigate(['/login']);
  }
}