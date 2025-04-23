import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthenticationService } from '../services/authentication.service';
import { map } from 'rxjs/operators';
export const nonAuthGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthenticationService);
  const router = inject(Router);

  return authService.currentUser$.pipe(
    map(user => {
      if (!user) {
        return true; // Allow access to login/signup
      }
      // Redirect to home if already logged in
      return router.createUrlTree(['/workout-list']);
    })
  );};
