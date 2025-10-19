import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ApiCallsService } from '../service/api-calls.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { firstValueFrom } from 'rxjs';

export const clientGuard: CanActivateFn =async (route, state) => {
const auth = inject(ApiCallsService);
  const router = inject(Router);
  const snack = inject(MatSnackBar);
  if (!auth.isLoggedIn()) {
    snack.open('Please login first', 'Close', { duration: 3000 });
    router.navigate(['/sign-in']);
    return false;
  }
  const role = auth.getUserRole();
  if (role !== 'Client') {
    snack.open('Access denied: Clients only', 'Close', { duration: 3000 });
    router.navigate(['/forbidden']);
    return false;
  } 
    try {
    const res = await firstValueFrom(auth.getClientOnly());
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

  
