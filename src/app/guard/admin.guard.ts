


import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiCallsService } from '../service/api-calls.service';
import { firstValueFrom } from 'rxjs';

export const adminGuard: CanActivateFn = async () => {
  const auth = inject(ApiCallsService);
  const router = inject(Router);
  const snack = inject(MatSnackBar);
   if (!auth.isLoggedIn()) {
      snack.open('Please login first', 'Close', { duration: 3000 });
      router.navigate(['/sign-in']);
      return false;
    }
    const role = auth.getUserRole();
    if (role !== 'Admin') {
      snack.open('Access denied: Admin only', 'Close', { duration: 3000 });
      router.navigate(['/forbidden']);
      return false;
    } 
      try {
      const res = await firstValueFrom(auth.getAdminOnly());
      snack.open(`Message: ${res.message}`, 'Close', { duration: 3000 });
      return true;
    } catch (err: any) {
      if (err.status === 403) {
        snack.open('Access forbidden. You do not have permission.', 'Close', { duration: 3000 });
        router.navigate(['/forbidden']);
      } else {
        snack.open('Error accessing the resource', 'Close', { duration: 3000 });
        router.navigate(['/home']);
      }
      return false;
    }
};

