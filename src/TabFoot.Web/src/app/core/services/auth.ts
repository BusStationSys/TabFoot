import { computed, inject, Service, signal } from '@angular/core';
import { AuthenticationSession, AuthenticatedUser } from '../models/auth';
import { TokenService } from './token';

@Service()
export class AuthService {
  private readonly tokenService = inject(TokenService);
  private readonly userState = signal<AuthenticatedUser | null>(null);

  readonly user = this.userState.asReadonly();
  readonly isAuthenticated = computed(() => this.userState() !== null);

  startSession(session: AuthenticationSession): void {
    this.userState.set(session.user);
    this.tokenService.set(session.accessToken);
  }

  endSession(): void {
    this.userState.set(null);
    this.tokenService.clear();
  }
}
