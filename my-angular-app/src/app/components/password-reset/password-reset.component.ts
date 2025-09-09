import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService, PasswordResetRequest } from '../../services/auth.service';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-password-reset',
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
  templateUrl: './password-reset.component.html',
  styleUrls: ['./password-reset.component.css']
})
export class PasswordResetComponent implements OnInit {
  @Output() closeDialog = new EventEmitter<void>();
  
  resetForm!: FormGroup;
  loading = false;
  errorMessage = '';
  successMessage = '';
  hideOldPassword = true;
  hideNewPassword = true;
  hideConfirmPassword = true;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.resetForm = this.formBuilder.group({
      oldPassword: ['', [Validators.required, Validators.minLength(6)]],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(form: FormGroup) {
    const newPassword = form.get('newPassword');
    const confirmPassword = form.get('confirmPassword');
    
    if (newPassword && confirmPassword && newPassword.value !== confirmPassword.value) {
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
    return this.resetForm.controls;
  }

  onSubmit(): void {
    // if (this.resetForm.invalid) {
    //   return;
    // }

    // this.loading = true;
    // this.errorMessage = '';
    // this.successMessage = '';

    // const userId = this.authService.getUserId();
    // if (!userId) {
    //   this.errorMessage = 'User session expired. Please login again.';
    //   this.loading = false;
    //   return;
    // }

    // const resetData: PasswordResetRequest = {
    //   oldPassword: this.resetForm.value.oldPassword,
    //   newPassword: this.resetForm.value.newPassword,
    //   userId: userId
    // };

    // this.authService.resetPassword(resetData).subscribe({
    //   next: (response) => {
    //     this.loading = false;
    //     if (response.success) {
    //       this.successMessage = 'Microsoft Teams password has been successfully updated!';
    //       setTimeout(() => {
    //         this.onClose();
    //       }, 2000);
    //     } else {
    //       this.errorMessage = response.message || 'Password reset failed. Please verify your old password and try again.';
    //     }
    //   },
    //   error: (error) => {
    //     this.loading = false;
    //     this.errorMessage = 'Password reset failed. Please check your old password and try again.';
    //     console.error('Password reset error:', error);
    //   }
    // });
  }

  onClose(): void {
    this.closeDialog.emit();
  }

  onCancel(): void {
    this.onClose();
  }
}