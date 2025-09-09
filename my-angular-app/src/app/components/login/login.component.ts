import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService, LoginRequest } from '../../services/auth.service';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    RouterLink
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  loading = false;
  errorMessage = '';
  hidePassword = true;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  onSubmit(): void {
    // if (this.loginForm.invalid) {
    //   return;
    // }

    // this.loading = true;
    // this.errorMessage = '';

    // const loginData: LoginRequest = {
    //   username: this.loginForm.value.username,
    //   password: this.loginForm.value.password
    // };

    // this.authService.login(loginData).subscribe({
    //   next: (response) => {
    //     this.loading = false;
    //     if (response.success) {
    //       this.router.navigate(['/home']);
    //     } else {
    //       this.errorMessage = response.message || 'Login failed. Please try again.';
    //     }
    //   },
    //   error: (error) => {
    //     this.loading = false;
    //     this.errorMessage = 'Login failed. Please check your credentials and try again.';
    //     console.error('Login error:', error);
    //   }
    // });
  }

  navigateToSignup(): void {
    this.router.navigate(['/signup']);
  }
}