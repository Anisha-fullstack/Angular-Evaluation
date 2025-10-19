
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpClient } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';  // ✅ add this
import { ApiCallsService } from '../service/api-calls.service';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,MatCardModule,RouterModule
  ],
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss']
})
export class SignUpComponent implements OnInit {
  roles: string[] = [];
  loading = false;

  signupForm = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    userRole: ['', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private snack: MatSnackBar,private apiCallsService:ApiCallsService
  ) {}

  ngOnInit(): void {
    this.apiCallsService.getRoles().subscribe({
      next: (data) => (this.roles = data),
      error: () => this.snack.open('Failed to load roles', 'Close', { duration: 3000 })
    });
  }

  onSubmit() {
    if (this.signupForm.invalid) return;
    this.loading = true;
    this.apiCallsService.postUser(this.signupForm.value).subscribe( (res) => {
        this.loading = false;
        if (res.succeeded) {
          this.router.navigate(['/sign-in']);
        } 
      
    });
  }
  get controls() {
    return this.signupForm.controls;
  }
}
