import { inject } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';
import { AuthService } from '../services/auth';

export interface ConfirmsLeave {
  confirmLeave(): boolean | Promise<boolean>;
}

/** Asks before leaving with unsaved changes. After "Sair" the session is gone, so it does not ask. */
export const unsavedChangesGuard: CanDeactivateFn<ConfirmsLeave> = (component) =>
  !inject(AuthService).isAuthenticated() || component.confirmLeave();
