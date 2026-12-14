import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const noAuthGuard: CanActivateFn = () => {
  const auth = inject(AuthService);

  return auth.isAuthenticated()
    ? inject(Router).createUrlTree(['/app/dashboard'])
    : true;
};
