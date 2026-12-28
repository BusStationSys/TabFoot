import { EnvironmentProviders, inject, isDevMode, provideAppInitializer } from '@angular/core';
import { AuthService } from '../services/auth';

/** Sessão provisória. Remover quando o login real existir. */
export function provideDevSession(): EnvironmentProviders {
  return provideAppInitializer(() => {
    if (isDevMode()) {
      inject(AuthService).startSession({
        user: { id: 'dev', displayName: 'Desenvolvimento', roles: [] },
        accessToken: '',
      });
    }
  });
}