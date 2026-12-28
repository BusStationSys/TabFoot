import { Routes } from '@angular/router';
import { unsavedChangesGuard } from '../../core/guards/unsaved-changes-guard';

const loadDetail = () =>
  import('./pages/competition-detail/competition-detail').then(
    ({ CompetitionDetail }) => CompetitionDetail,
  );

export const COMPETITIONS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/competition-list/competition-list').then(
        ({ CompetitionList }) => CompetitionList,
      ),
  },
  {
    path: 'new',
    data: { mode: 'create' },
    canDeactivate: [unsavedChangesGuard],
    loadComponent: loadDetail,
  },
  {
    path: 'report',
    loadComponent: () =>
      import('./pages/competition-report/competition-report').then(
        ({ CompetitionReport }) => CompetitionReport,
      ),
  },
  {
    path: ':id',
    data: { mode: 'read' },
    loadComponent: loadDetail,
  },
  {
    path: ':id/edit',
    data: { mode: 'edit' },
    canDeactivate: [unsavedChangesGuard],
    loadComponent: loadDetail,
  },
];
