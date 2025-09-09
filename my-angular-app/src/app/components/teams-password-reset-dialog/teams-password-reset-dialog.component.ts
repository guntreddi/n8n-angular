import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-teams-password-reset-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule,
    FormsModule
  ],
  templateUrl: './teams-password-reset-dialog.component.html',
  styleUrls: ['./teams-password-reset-dialog.component.css']
})
export class TeamsPasswordResetDialogComponent {
  isLoading = false;
  message = '';
  messageType: 'success' | 'error' | '' = '';

    email: string = '';
  response: any;
  loading = false;
  error: string | null = null;
 
  private apiUrl = '/api/webhook-test/reset-request';
  private username = 'admin';
  private password = 'nimda';

  constructor(
    private http: HttpClient,
    private fb: FormBuilder,
    private authService: AuthService,
    public dialogRef: MatDialogRef<TeamsPasswordResetDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
  }

  async onSubmit() {
   if (!this.email) {
      this.error = 'Please enter an email';
      return;
    }
    this.error = null;
    this.loading = true;
    this.response = null;
 
    const authToken = btoa(`${this.username}:${this.password}`);
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Basic ${authToken}`
    });
 
    const body = {
      email: this.email
    };
 
    this.http.post(this.apiUrl, body, { headers })
      .subscribe({
        next: (res) => {
          this.response = res;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Request failed';
          this.loading = false;
          console.error(err);
        }
      });
  }

  onCancel(): void {
    this.dialogRef.close({ success: false });
  }

}
