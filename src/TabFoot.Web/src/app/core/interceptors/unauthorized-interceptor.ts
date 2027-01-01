import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth';
import { TokenService } from '../services/token';

/** Ends the session when the API rejects the current token. */
export const unauthorizedInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = inject(TokenService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: unknown) => {
      const sent = req.headers.get('Authorization');

      // Ignores requests without a token and late answers from a previous session.
      if (
        error instanceof HttpErrorResponse &&
        error.status === 401 &&
        sent !== null &&
        sent === `Bearer ${token.accessToken()}`
      ) {
        const returnUrl = router.url;

        auth.endSession();
        void router.navigate(['/login'], {
          queryParams: { returnUrl, reason: 'expired' },
        });
      }

      return throwError(() => error);
    }),
  );
};