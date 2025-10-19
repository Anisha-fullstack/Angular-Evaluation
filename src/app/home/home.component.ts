import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';
import { RouterModule, Router } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ApiCallsService } from '../service/api-calls.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatProgressSpinnerModule ,MatCardModule, MatButtonModule, MatSnackBarModule, HttpClientModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  fullName: string = '';
  email: string = '';
  role: string = '';
  loadingAdmin = false;
  loadingClient = false;
 token = sessionStorage.getItem('token');

  constructor(private auth: ApiCallsService, private apiCallsService:ApiCallsService,private snack: MatSnackBar, private router: Router, private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchProfile();
  }

  fetchProfile() {
    if (!this.token) {
      this.router.navigate(['/sign-in']);
      return;
    }
    this.apiCallsService.getUser().subscribe((res:any) => {
        this.fullName = res.fullname;
        this.email = res.email;
        this.role = res.role;
    });
  }

  logout() {
   this.apiCallsService.logout();
  }

  callAdmin() {
    
    if (!this.token) return;
     this.loadingAdmin = true;
  this.router.navigate(['/admin-dashboard'])
    .finally(() => {
      this.loadingAdmin = false;
    });
  }

  callClient() {
      this.loadingClient = true;
  this.router.navigate(['/client-dashboard'])
    .finally(() => {
      this.loadingClient = false;
    });
  }
}
