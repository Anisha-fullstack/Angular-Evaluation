import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError, tap, throwError } from 'rxjs';
import { ApiCallsService } from './api-calls.service';

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const snack = inject(MatSnackBar);
  const api = inject(ApiCallsService);
  const token = sessionStorage.getItem('token');
  const authReq = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }): req;
  return next(authReq).pipe(
    tap((event: any) => {
      if (event?.status >= 200 && event?.status < 300) {
        snack.open('✅ Request completed successfully!', 'Close', { duration: 2000 });
      }
    }),
    catchError((error) => {
      const messages: Record<number, string> = {
        0: '⚠️ Unable to connect to server. Check your network.',
        400: '❗ Bad request. Please check your input.',
        401: '🔒 Session expired. Please login again.',
        403: '🚫 Access forbidden. You do not have permission.',
        404: '🔍 Resource not found.',
        500: '💥 Server error. Please try again later.'
      };

      const message = messages[error.status] || `Unexpected error: ${error.message}`;
      snack.open(message, 'Close', { duration: 3000 });
      if (error.status === 401) router.navigate(['/sign-in']);
      if (error.status === 403) router.navigate(['/forbidden']);

      return throwError(() => error);
    })
  );
};
