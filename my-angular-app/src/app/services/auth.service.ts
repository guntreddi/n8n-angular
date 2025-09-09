import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, tap } from 'rxjs/operators';

export interface User {
  id?: number;
  username: string;
  email: string;
  password?: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface SignupRequest {
  username: string;
  email: string;
  password: string;
}

export interface PasswordResetRequest {
  oldPassword: string;
  newPassword: string;
  userId: number;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  data?: any;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://juvarya.app.n8n.cloud/webhook-test/reset-request';
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    // Check if user is already logged in
  }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json'
    });
  }

  async resetTeamsPassword(email: string): Promise<ApiResponse> {
    try {
      const response = await this.http.post<ApiResponse>(
        this.apiUrl,
        { email },
        { headers: this.getHeaders() }
      ).toPromise();
      
      return response || { success: true, message: 'Password reset request sent successfully' };
    } catch (error: any) {
      console.error('Teams password reset error:', error);
      throw new Error(error.error?.message || 'Failed to send password reset request');
    }
  }
}