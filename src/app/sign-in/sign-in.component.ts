import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { HttpClientModule } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { ApiCallsService } from '../service/api-calls.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    HttpClientModule,MatCardModule,RouterModule
  ],
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.scss']
})
export class SignInComponent {
 loading=false;
  signInForm = this.fb.group({
  email: ['', [Validators.required, Validators.email]],
  password: ['', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private authService: ApiCallsService,
    private router: Router,
    private snack: MatSnackBar,
  ) {}

  get controlled() {
    return this.signInForm.controls;
  }

  onSubmit() {
    if (this.signInForm.invalid) return;
    this.loading = true;
    this.authService.signIn(this.signInForm.value).pipe(finalize(() => this.loading= false)).subscribe((res) => {
        if (res.token) {
          sessionStorage.setItem('token', res.token);
          this.router.navigate(['/home']); 
        } 
    });
  }
}
