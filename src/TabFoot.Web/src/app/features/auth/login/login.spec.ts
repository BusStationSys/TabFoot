import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { API_CONFIG, DEFAULT_API_CONFIG } from '../../../core/config/api.config';
import { apiErrorInterceptor } from '../../../core/interceptors/api-error-interceptor';
import { AuthService } from '../../../core/services/auth';
import { Login } from './login';

const URL = '/api/auth/login';

async function openLogin(returnUrl?: string) {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([]),
      provideHttpClient(withInterceptors([apiErrorInterceptor])),
      provideHttpClientTesting(),
      { provide: API_CONFIG, useValue: DEFAULT_API_CONFIG },
    ],
  });

  const router = TestBed.inject(Router);
  vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);

  const fixture = TestBed.createComponent(Login);
  fixture.componentRef.setInput('returnUrl', returnUrl);
  const element = fixture.nativeElement as HTMLElement;

  const settle = async () => {
    for (let turn = 0; turn < 5; turn++) {
      await new Promise((resolve) => setTimeout(resolve, 5));
      fixture.detectChanges();
    }
  };

  const type = (selector: string, value: string) => {
    const input = element.querySelector<HTMLInputElement>(selector)!;
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  };

  const enter = async (email: string, password: string) => {
    type('#email', email);
    type('#password', password);
    element.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
    await settle();
  };

  await settle();

  return { http: TestBed.inject(HttpTestingController), router, element, settle, enter };
}

describe('Login', () => {
  afterEach(() => vi.restoreAllMocks());

  it('does not call the API with invalid fields', async () => {
    const page = await openLogin();

    await page.enter('abc', '');

    page.http.expectNone(URL);
    expect(page.element.textContent).toContain('Informe um e-mail válido.');
    expect(page.element.textContent).toContain('Informe sua senha.');
  });

  it('starts the session and returns to the previous page', async () => {
    const page = await openLogin('/app/competitions?page=2');

    await page.enter('ana@tabfoot.test', 'segredo');
    const request = page.http.expectOne({ method: 'POST', url: URL });
    expect(request.request.body).toEqual({ email: 'ana@tabfoot.test', senha: 'segredo' });

    request.flush({
      accessToken: 'token',
      usuario: { id: '1', nome: 'Ana', perfil: 'Organizador' },
    });
    await page.settle();

    expect(TestBed.inject(AuthService).user()).toEqual({
      id: '1',
      displayName: 'Ana',
      roles: ['Organizador'],
    });
    expect(page.router.navigateByUrl).toHaveBeenCalledWith('/app/competitions?page=2');
  });

  it('ignores a return address outside the application', async () => {
    const page = await openLogin('https://example.com');

    await page.enter('ana@tabfoot.test', 'segredo');
    page.http.expectOne(URL).flush({
      accessToken: 'token',
      usuario: { id: '1', nome: 'Ana', perfil: 'Mesario' },
    });
    await page.settle();

    expect(page.router.navigateByUrl).toHaveBeenCalledWith('/app/dashboard');
  });

  it.each([
    [401, 'E-mail ou senha inválidos.'],
    [429, 'Muitas tentativas.'],
  ])('shows the message of a %i', async (status, message) => {
    const page = await openLogin();

    await page.enter('ana@tabfoot.test', 'errada');
    page.http.expectOne(URL).flush(null, { status, statusText: 'Error' });
    await page.settle();

    expect(page.element.textContent).toContain(message);
    expect(TestBed.inject(AuthService).isAuthenticated()).toBe(false);
  });
});