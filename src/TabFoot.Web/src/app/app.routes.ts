import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./layout/public-layout/public-layout').then(
        ({ PublicLayout }) => PublicLayout,
      ),
    loadChildren: () =>
      import('./features/auth/auth.routes').then(({ AUTH_ROUTES }) => AUTH_ROUTES),
  },
  {
    path: 'app',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./layout/main-layout/main-layout').then(
        ({ MainLayout }) => MainLayout,
      ),
    children: [
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./features/dashboard/dashboard.routes').then(
            ({ DASHBOARD_ROUTES }) => DASHBOARD_ROUTES,
          ),
      },
      {
        path: 'competitions',
        loadChildren: () =>
          import('./features/competitions/competitions.routes').then(
            ({ COMPETITIONS_ROUTES }) => COMPETITIONS_ROUTES,
          ),
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
