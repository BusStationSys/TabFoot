import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth';
import { unsavedChangesGuard } from './unsaved-changes-guard';

describe('unsavedChangesGuard', () => {
  const run = (answer: boolean) =>
    TestBed.runInInjectionContext(() =>
      unsavedChangesGuard(
        { confirmLeave: () => answer },
        {} as ActivatedRouteSnapshot,
        {} as RouterStateSnapshot,
        {} as RouterStateSnapshot,
      ),
    );

  it('follows the answer of the page while there is a session', () => {
    TestBed.inject(AuthService).startSession({
      accessToken: '',
      user: { id: '1', displayName: 'Teste', roles: [] },
    });

    expect(run(false)).toBe(false);
    expect(run(true)).toBe(true);
  });

  it('does not hold the user after the session ends', () => {
    expect(run(false)).toBe(true);
  });
});
