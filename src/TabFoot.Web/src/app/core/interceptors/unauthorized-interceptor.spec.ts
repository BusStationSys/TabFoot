import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { API_CONFIG, DEFAULT_API_CONFIG } from '../config/api.config';
import { AuthService } from '../services/auth';
import { TokenService } from '../services/token';
import { apiErrorInterceptor } from './api-error-interceptor';
import { authInterceptor } from './auth-interceptor';
import { unauthorizedInterceptor } from './unauthorized-interceptor';

const CURRENT_URL = '/app/competitions?page=2';

describe('unauthorizedInterceptor', () => {
  let auth: AuthService;
  let client: HttpClient;
  let http: HttpTestingController;
  let router: Router;

  const startSession = (accessToken: string) =>
    auth.startSession({
      accessToken,
      user: { id: '1', displayName: 'Teste', roles: [] },
    });

  /** Sends a request and returns what is needed to answer it and to read its error. */
  const send = (url: string) => {
    const errors: unknown[] = [];
    client.get(url).subscribe({ error: (error: unknown) => errors.push(error) });
    const request = http.expectOne(url);

    return {
      errors,
      fail: (status: number) => request.flush(null, { status, statusText: 'Error' }),
    };
  };

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'app/competitions', children: [] }]),
        // Same order as in app.config.ts.
        provideHttpClient(
          withInterceptors([authInterceptor, apiErrorInterceptor, unauthorizedInterceptor]),
        ),
        provideHttpClientTesting(),
        { provide: API_CONFIG, useValue: DEFAULT_API_CONFIG },
      ],
    });

    auth = TestBed.inject(AuthService);
    client = TestBed.inject(HttpClient);
    http = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);

    await router.navigateByUrl(CURRENT_URL);
    vi.spyOn(router, 'navigate').mockResolvedValue(true);
  });

  afterEach(() => {
    http.verify();
    vi.restoreAllMocks();
  });

  it('ends the session and goes to login when the token is rejected', () => {
    startSession('token');

    send('/api/competicoes').fail(401);

    expect(auth.isAuthenticated()).toBe(false);
    expect(router.navigate).toHaveBeenCalledTimes(1);
    expect(router.navigate).toHaveBeenCalledWith(['/login'], {
      queryParams: { returnUrl: CURRENT_URL, reason: 'expired' },
    });
  });

  it('still delivers the normalized error to the caller', () => {
    startSession('token');

    const request = send('/api/competicoes');
    request.fail(401);

    expect(request.errors).toEqual([expect.objectContaining({ status: 401 })]);
  });

  it('ignores a 401 of a request without a token, such as a wrong password', () => {
    send('/api/auth/login').fail(401);

    expect(router.navigate).not.toHaveBeenCalled();
  });

  it.each([403, 404, 500])('keeps the session on a %i', (status) => {
    startSession('token');

    send('/api/competicoes').fail(status);

    expect(auth.isAuthenticated()).toBe(true);
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('navigates once when several requests are rejected', () => {
    startSession('token');
    const first = send('/api/competicoes');
    const second = send('/api/times');

    first.fail(401);
    second.fail(401);

    expect(router.navigate).toHaveBeenCalledTimes(1);
  });

  it('does not end a new session because of an old token', () => {
    startSession('old');
    const late = send('/api/competicoes');
    startSession('new');

    late.fail(401);

    expect(auth.isAuthenticated()).toBe(true);
    expect(TestBed.inject(TokenService).accessToken()).toBe('new');
    expect(router.navigate).not.toHaveBeenCalled();
  });
});