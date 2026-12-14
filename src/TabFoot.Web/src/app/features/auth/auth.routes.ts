import { Routes } from '@angular/router';
import { noAuthGuard } from '../../core/guards/no-auth-guard';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    canActivate: [noAuthGuard],
    loadComponent: () => import('./login/login').then(({ Login }) => Login),
  },
];
