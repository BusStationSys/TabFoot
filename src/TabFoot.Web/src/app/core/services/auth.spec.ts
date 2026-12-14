import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth';
import { TokenService } from './token';

describe('AuthService', () => {
  let auth: AuthService;
  let token: TokenService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    auth = TestBed.inject(AuthService);
    token = TestBed.inject(TokenService);
  });

  it('keeps session state in memory and clears it on logout', () => {
    auth.startSession({
      accessToken: 'integration-token',
      user: {
        id: 'user-1',
        displayName: 'Tournament Manager',
        roles: [],
      },
    });

    expect(auth.isAuthenticated()).toBe(true);
    expect(token.accessToken()).toBe('integration-token');

    auth.endSession();

    expect(auth.isAuthenticated()).toBe(false);
    expect(token.accessToken()).toBeNull();
  });
});
