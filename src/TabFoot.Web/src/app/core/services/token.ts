import { Service } from '@angular/core';
import { signal } from '@angular/core';

@Service()
export class TokenService {
  private readonly accessTokenState = signal<string | null>(null);

  readonly accessToken = this.accessTokenState.asReadonly();

  set(token: string): void {
    this.accessTokenState.set(token);
  }

  clear(): void {
    this.accessTokenState.set(null);
  }
}
