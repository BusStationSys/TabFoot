import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { API_CONFIG, DEFAULT_API_CONFIG } from '../../core/config/api.config';
import { apiErrorInterceptor } from '../../core/interceptors/api-error-interceptor';
import { PagedResult } from '../../core/models/paged-result';
import { AuthService } from '../../core/services/auth';
import { COMPETITIONS_ROUTES } from './competitions.routes';
import { CompetitionResponse } from './models/competition';

/** Test data and setup shared by the specs of this feature. */
export const COMPETITION: CompetitionResponse = {
  id: '6f1c',
  descricao: 'Copa de Verão',
  dataInicio: '2026-01-01',
  dataTermino: '2026-02-10',
  pontoVitoria: 3,
  pontoEmpate: 1,
  dataHoraInclusao: '2025-12-01T10:00:00-03:00',
  dataHoraUltimaAlteracao: '2025-12-02T11:30:00-03:00',
};

export function pageOf(
  data: readonly CompetitionResponse[],
  overrides: Partial<PagedResult<CompetitionResponse>> = {},
): PagedResult<CompetitionResponse> {
  return {
    data,
    pageNumber: 1,
    pageSize: 10,
    totalRecords: data.length,
    totalPages: data.length ? 1 : 0,
    hasPreviousPage: false,
    hasNextPage: false,
    ...overrides,
  };
}

/** Opens a page of the feature through its real routes. */
export async function openPage(url: string) {
  TestBed.configureTestingModule({
    providers: [
      provideRouter(
        [{ path: 'app/competitions', children: COMPETITIONS_ROUTES }],
        withComponentInputBinding(),
      ),
      provideHttpClient(withInterceptors([apiErrorInterceptor])),
      provideHttpClientTesting(),
      { provide: API_CONFIG, useValue: DEFAULT_API_CONFIG },
    ],
  });
  TestBed.inject(AuthService).startSession({
    accessToken: '',
    user: { id: '1', displayName: 'Teste', roles: [] },
  });

  const harness = await RouterTestingHarness.create(url);
  const http = TestBed.inject(HttpTestingController);
  const element = harness.fixture.nativeElement as HTMLElement;

  return {
    http,
    element,
    /**
     * Lets promises, effects and lazy routes finish. It does not use `whenStable`, which never
     * resolves while the leave dialog holds the navigation.
     */
    settle: async () => {
      for (let turn = 0; turn < 5; turn++) {
        await new Promise((resolve) => setTimeout(resolve, 5));
        harness.fixture.detectChanges();
      }
    },
    button: (label: string, root: ParentNode = element) => {
      const found = [...root.querySelectorAll<HTMLElement>('button, a')].find(
        (item) => (item.getAttribute('aria-label') ?? item.textContent?.trim()) === label,
      );

      if (!found) {
        throw new Error(`Button not found: ${label}`);
      }

      return found;
    },
    type: (selector: string, value: string) => {
      const input = element.querySelector<HTMLInputElement>(selector)!;
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    },
  };
}
