import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { COMPETITION, openPage } from '../../competitions.testing';

describe('CompetitionDetail', () => {
  it('shows a record as text in read mode', async () => {
    const page = await openPage('/app/competitions/6f1c');
    page.http.expectOne('/api/competicoes/6f1c').flush(COMPETITION);
    await page.settle();

    expect(page.element.querySelector('h1')?.textContent).toContain('Copa de Verão');
    expect(page.element.querySelector('dl')?.textContent).toContain('10/02/2026');
    expect(page.element.querySelector('input')).toBeNull();
  });

  it('links a missing record to the search', async () => {
    const page = await openPage('/app/competitions/x?descricao=copa');
    page.http
      .expectOne('/api/competicoes/x')
      .flush(null, { status: 404, statusText: 'Not Found' });
    await page.settle();

    expect(page.element.textContent).toContain('Registro não encontrado.');
    expect(page.button('Ir para a consulta').getAttribute('href')).toBe(
      '/app/competitions?descricao=copa',
    );
  });

  it('creates with the defaults and opens the record', async () => {
    const page = await openPage('/app/competitions/new');
    page.type('#description', 'Copa de Verão');
    page.type('#start-date', '2026-01-01');
    page.type('#end-date', '2026-02-10');
    page.button('Salvar').click();
    await page.settle();

    const request = page.http.expectOne({ method: 'POST', url: '/api/competicoes' });
    expect(request.request.body).toEqual({
      descricao: 'Copa de Verão',
      dataInicio: '2026-01-01',
      dataTermino: '2026-02-10',
      pontoVitoria: 3,
      pontoEmpate: 1,
    });
    expect(page.element.querySelector('button[type=submit]')?.hasAttribute('disabled')).toBe(true);

    request.flush(COMPETITION, { status: 201, statusText: 'Created' });
    await page.settle();

    expect(TestBed.inject(Router).url).toBe('/app/competitions/6f1c');
    page.http.expectOne({ method: 'GET', url: '/api/competicoes/6f1c' });
  });

  it('updates and reads the record again', async () => {
    const page = await openPage('/app/competitions/6f1c/edit');
    page.http.expectOne('/api/competicoes/6f1c').flush(COMPETITION);
    await page.settle();
    expect(page.element.querySelector<HTMLInputElement>('#start-date')?.value).toBe('2026-01-01');

    page.type('#description', 'Copa de Inverno');
    page.button('Salvar').click();
    await page.settle();
    const request = page.http.expectOne({ method: 'PUT', url: '/api/competicoes/6f1c' });
    expect(request.request.body.descricao).toBe('Copa de Inverno');
    request.flush(null, { status: 204, statusText: 'No Content' });
    await page.settle();

    expect(TestBed.inject(Router).url).toBe('/app/competitions/6f1c');
    page.http.expectOne({ method: 'GET', url: '/api/competicoes/6f1c' });
  });

  it('asks before leaving with unsaved changes', async () => {
    const page = await openPage('/app/competitions/new');
    page.type('#description', 'Rascunho');
    page.button('Voltar').click();
    await page.settle();

    const dialog = page.element.querySelector('c-modal')!;
    expect(dialog.textContent).toContain('ainda não foram salvas');
    page.button('Cancelar', dialog).click();
    await page.settle();
    expect(TestBed.inject(Router).url).toBe('/app/competitions/new');

    page.button('Voltar').click();
    await page.settle();
    page.button('Sair sem salvar', dialog).click();
    await page.settle();
    expect(TestBed.inject(Router).url).toBe('/app/competitions');
  });
});
