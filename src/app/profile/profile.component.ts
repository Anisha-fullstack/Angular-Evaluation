import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiCallsService } from '../service/api-calls.service';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone:true,
  imports:[MatIconModule,MatProgressSpinnerModule,CommonModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  user: any;
  loading = true;

  constructor(private api: ApiCallsService, private router: Router) {}

  ngOnInit(): void {
    this.api.getUser().subscribe( (res) => { this.user = res; this.loading = false; },
    );
  }

  goBack() {
    this.user.role==='Client'?this.router.navigate(['/client-dashboard']):this.router.navigate(['/admin-dashboard']);
    ;
  }

  logout() {
    this.api.logout();
  }
}
