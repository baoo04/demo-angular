import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStore } from '../stores/auth.store';
import { map } from 'rxjs';

export const authGuard: CanActivateFn = () => {
  const authStore = inject(AuthStore);
  const router = inject(Router);

  return authStore.token$.pipe(
    map((token) => {
      if (token) {
        return true;
      }

      router.navigate(['/login']);
      return false;
    }),
  );
};
