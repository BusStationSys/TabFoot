import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { NotificationService } from '../../../../core/services/notification';
import { COMPETITION, openPage, pageOf } from '../../competitions.testing';

const isSearch = ({ url }: { url: string }) => url === '/api/competicoes';

describe('CompetitionList', () => {
  it('starts with the most recent competitions',async () => {
    const page = await openPage('/app/competitions');
    const { request } = page.http.expectOne(isSearch);

    expect(request.params.toString()).toBe(
      'orderBy=DataInicio&descending=true&pageNumber=1&pageSize=10',
    );
  });

  it('shows the records with formatted dates and links', async () => {
    const page = await openPage('/app/competitions?descricao=copa');
    page.http.expectOne(isSearch).flush(pageOf([COMPETITION]));
    await page.settle();

    expect(page.element.textContent).toContain('01/01/2026');
    expect(page.element.textContent).toContain('Total de registros: 1');
    expect(page.button('Editar Copa de Verão').getAttribute('href')).toBe(
      '/app/competitions/6f1c/edit?descricao=copa',
    );
  });

  it('tells apart an empty registration from a search without results', async () => {
    const page = await openPage('/app/competitions');
    page.http.expectOne(isSearch).flush(pageOf([]));
    await page.settle();
    expect(page.element.textContent).toContain('Nenhuma competição cadastrada ainda.');

    await TestBed.inject(Router).navigateByUrl('/app/competitions?descricao=xyz');
    await page.settle();
    page.http.expectOne(isSearch).flush(pageOf([]));
    await page.settle();
    expect(page.element.textContent).toContain('Nenhuma competição encontrada para estes filtros.');
  });

  it('puts the filters in the URL and goes back to the first page', async () => {
    const page = await openPage('/app/competitions?pageNumber=3');
    page.http
      .expectOne(isSearch)
      .flush(pageOf([COMPETITION], { pageNumber: 3, totalPages: 3, totalRecords: 21 }));
    await page.settle();

    page.type('#filter-description', ' verão ');
    page.button('Filtrar').click();
    await page.settle();

    expect(TestBed.inject(Router).url).toBe('/app/competitions?descricao=ver%C3%A3o');
    expect(page.http.expectOne(isSearch).request.params.get('pageNumber')).toBe('1');
  });

  it('does not search an inverted period', async () => {
    const page = await openPage('/app/competitions');
    page.http.expectOne(isSearch).flush(pageOf([COMPETITION]));
    await page.settle();

    page.type('#filter-start', '2026-02-01');
    page.type('#filter-end', '2026-01-01');
    page.button('Filtrar').click();
    await page.settle();

    expect(page.element.textContent).toContain(
      'A Data de Término não pode ser anterior à Data de Início.',
    );
    page.http.expectNone(isSearch);
  });

  it('sorts in the API when a header is clicked', async () => {
    const page = await openPage('/app/competitions');
    page.http.expectOne(isSearch).flush(pageOf([COMPETITION]));
    await page.settle();

    const header = [...page.element.querySelectorAll('[role=columnheader]')].find((item) =>
      item.textContent?.includes('Descrição'),
    );
    header?.querySelector<HTMLElement>('.datatable-header-cell-label')?.click();
    await page.settle();

    const { params } = page.http.expectOne(isSearch).request;
    expect(params.get('orderBy')).toBe('Descricao');
    expect(params.get('descending')).toBe('false');
  });

  it('deletes only after the confirmation', async () => {
    const page = await openPage('/app/competitions');
    page.http.expectOne(isSearch).flush(pageOf([COMPETITION]));
    await page.settle();

    page.button('Excluir Copa de Verão').click();
    await page.settle();
    const dialog = page.element.querySelector('c-modal')!;
    expect(dialog.textContent).toContain('Copa de Verão');
    page.button('Cancelar', dialog).click();
    await page.settle();
    page.http.expectNone({ method: 'DELETE' });

    page.button('Excluir Copa de Verão').click();
    await page.settle();
    page.button('Excluir', dialog).click();
    await page.settle();
    page.http
      .expectOne({ method: 'DELETE', url: '/api/competicoes/6f1c' })
      .flush(null, { status: 204, statusText: 'No Content' });
    await page.settle();

    page.http.expectOne(isSearch);
    expect(TestBed.inject(NotificationService).notifications()[0].message).toBe(
      'Competição excluída.',
    );
  });

  it('shows why a competition in use cannot be deleted', async () => {
    const page = await openPage('/app/competitions');
    page.http.expectOne(isSearch).flush(pageOf([COMPETITION]));
    await page.settle();

    page.button('Excluir Copa de Verão').click();
    await page.settle();
    page.button('Excluir', page.element.querySelector('c-modal')!).click();
    await page.settle();
    page.http
      .expectOne({ method: 'DELETE' })
      .flush({ detail: 'Registro vinculado.' }, { status: 409, statusText: 'Conflict' });
    await page.settle();

    expect(page.element.querySelector('c-alert')?.textContent).toContain('Registro vinculado.');
  });

  it('goes to the last page when the current one no longer exists', async () => {
    const page = await openPage('/app/competitions?pageNumber=3');
    page.http
      .expectOne(isSearch)
      .flush(pageOf([], { pageNumber: 3, totalPages: 2, totalRecords: 20 }));
    await page.settle();

    expect(page.http.expectOne(isSearch).request.params.get('pageNumber')).toBe('2');
  });

  it('offers a new attempt when the API is offline', async () => {
    const page = await openPage('/app/competitions');
    page.http.expectOne(isSearch).error(new ProgressEvent('error'));
    await page.settle();
    expect(page.element.textContent).toContain('Não foi possível conectar à API.');

    page.button('Tentar novamente').click();
    await page.settle();
    page.http.expectOne(isSearch).flush(pageOf([COMPETITION]));
    await page.settle();
    expect(page.element.textContent).toContain('Copa de Verão');
  });
});
