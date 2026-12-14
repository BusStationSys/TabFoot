import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { ApiError } from '../models/api-error';

export const apiErrorInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    catchError((error: unknown) => {
      if (!(error instanceof HttpErrorResponse)) {
        return throwError(() => error);
      }

      const response: ApiError = {
        status: error.status,
        message:
          error.status === 0
            ? 'Não foi possível conectar à API.'
            : 'A API não conseguiu concluir a solicitação.',
        details: error.error,
      };

      return throwError(() => response);
    }),
  );
