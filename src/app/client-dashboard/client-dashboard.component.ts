import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterModule, Router } from '@angular/router';
import { ApiCallsService } from '../service/api-calls.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule, MatSnackBarModule, RouterModule,MatIconModule],
  templateUrl: './client-dashboard.component.html',
  styleUrls: ['./client-dashboard.component.scss']
})
export class ClientDashboardComponent  {
  fullName = '';
  email = '';
  role = '';
  message = '';

  constructor(
    private api: ApiCallsService,
    private router: Router
  ) {}

  logout(){
        this.api.logout();
  }
  goBack(){
    this.router.navigate(["/home"])
  }
  goToProfile(){
        this.router.navigate(["/profile"])

  }
}
