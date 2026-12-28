import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { COMPETITION, pageOf } from '../competitions.testing';
import { API_CONFIG, DEFAULT_API_CONFIG } from '../../../core/config/api.config';
import { CompetitionFilter, CompetitionRequest, CompetitionResponse } from '../models/competition';
import { CompetitionApiService } from './competition-api';

const FILTER: CompetitionFilter = {
  descricao: 'copa',
  dataInicio: '2026-01-01',
  dataTermino: '',
  orderBy: 'Descricao',
  descending: false,
};

const REQUEST: CompetitionRequest = {
  descricao: 'Copa',
  dataInicio: '2026-01-01',
  dataTermino: '2026-02-01',
  pontoVitoria: 3,
  pontoEmpate: 1,
};

describe('CompetitionApiService', () => {
  let api: CompetitionApiService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: API_CONFIG, useValue: DEFAULT_API_CONFIG },
      ],
    });
    api = TestBed.inject(CompetitionApiService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('sends filters, sorting and page, without the empty filters', () => {
    api.getPage(FILTER, 2, 10).subscribe();

    const { request } = http.expectOne(({ url }) => url === '/api/competicoes');
    expect(request.method).toBe('GET');
    expect(request.params.toString()).toBe(
      'descricao=copa&dataInicio=2026-01-01&orderBy=Descricao&descending=false&pageNumber=2&pageSize=10',
    );
  });

  it('joins every page for the report', () => {
    let result: readonly CompetitionResponse[] | undefined;
    api.getAll(FILTER).subscribe((all) => (result = all));

    http
      .expectOne(({ params }) => params.get('pageNumber') === '1' && params.get('pageSize') === '200')
      .flush(pageOf([COMPETITION], { hasNextPage: true }));
    expect(result).toBeUndefined();

    http
      .expectOne(({ params }) => params.get('pageNumber') === '2')
      .flush(pageOf([{ ...COMPETITION, id: 'b' }], { pageNumber: 2 }));
    expect(result?.map(({ id }) => id)).toEqual([COMPETITION.id, 'b']);
  });

  it('uses the verb and route of each operation', () => {
    api.getById('a').subscribe();
    api.create(REQUEST).subscribe();
    api.update('b', REQUEST).subscribe();
    api.delete('c').subscribe();

    http.expectOne({ method: 'GET', url: '/api/competicoes/a' });
    expect(http.expectOne({ method: 'POST', url: '/api/competicoes' }).request.body).toEqual(
      REQUEST,
    );
    expect(http.expectOne({ method: 'PUT', url: '/api/competicoes/b' }).request.body).toEqual(
      REQUEST,
    );
    http.expectOne({ method: 'DELETE', url: '/api/competicoes/c' });
  });
});
