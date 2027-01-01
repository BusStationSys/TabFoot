import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { API_CONFIG, DEFAULT_API_CONFIG } from './core/config/api.config';
import { provideDevSession } from './core/dev/dev-session';
import { apiErrorInterceptor } from './core/interceptors/api-error-interceptor';
import { authInterceptor } from './core/interceptors/auth-interceptor';
import { unauthorizedInterceptor } from './core/interceptors/unauthorized-interceptor';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(
      withInterceptors([authInterceptor, apiErrorInterceptor, unauthorizedInterceptor]),
    ),
    { provide: API_CONFIG, useValue: DEFAULT_API_CONFIG },
    provideDevSession(),
  ],
};