import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';
import { MatDialog } from '@angular/material/dialog';
import { PasswordResetComponent } from '../password-reset/password-reset.component';
import { TeamsPasswordResetDialogComponent } from '../teams-password-reset-dialog/teams-password-reset-dialog.component';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    MatMenuModule,
    PasswordResetComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  currentUser: User | null = null;
  showPasswordResetDialog = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    // this.currentUser = this.authService.getCurrentUser();
    
    // // Subscribe to user changes
    // this.authService.currentUser$.subscribe(user => {
    //   this.currentUser = user;
    //   if (!user) {
    //     this.router.navigate(['/login']);
    //   }
    // });
  }

  openPasswordResetDialog(): void {
    this.showPasswordResetDialog = true;
  }

  closePasswordResetDialog(): void {
    this.showPasswordResetDialog = false;
  }

  openTeamsPasswordResetDialog(): void {
    const dialogRef = this.dialog.open(TeamsPasswordResetDialogComponent, {
      width: '500px',
      maxWidth: '90vw',
      disableClose: false,
      autoFocus: true,
      restoreFocus: true
    });

    dialogRef.afterClosed().subscribe((result: any) => {
      if (result?.success) {
        console.log('Teams password reset request sent for:', result.email);
      }
    });
  }

  logout(): void {
    this.router.navigate(['/login']);
  }
}