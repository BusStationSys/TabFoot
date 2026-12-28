import { COMPETITION, openPage, pageOf } from '../../competitions.testing';

describe('CompetitionReport', () => {
  it('asks the API for every record with the filters and sorting of the search',async () => {
    const page = await openPage(
      '/app/competitions/report?descricao=copa&dataInicio=2026-01-01&orderBy=Descricao&descending=false&pageNumber=4',
    );
    const { request } = page.http.expectOne(({ url }) => url === '/api/competicoes');
    expect(request.params.get('pageNumber')).toBe('1');
    expect(request.params.get('pageSize')).toBe('200');
    expect(request.params.get('orderBy')).toBe('Descricao');
    expect(request.params.get('descricao')).toBe('copa');
  });

  it('shows the title, the filters, the rows and the total', async () => {
    const page = await openPage('/app/competitions/report?descricao=copa');
    page.http
      .expectOne(({ url }) => url === '/api/competicoes')
      .flush(pageOf([COMPETITION, { ...COMPETITION, id: 'b' }]));
    await page.settle();

    const sheet = page.element.querySelector('article')!;
    expect(sheet.textContent).toContain('Relação de competições');
    expect(sheet.textContent).toContain('descrição contém "copa"');
    expect(sheet.querySelectorAll('tbody tr').length).toBe(2);
    expect(sheet.textContent).toContain('Total de registros: 2');

    const print = vi.spyOn(window, 'print').mockImplementation(() => undefined);
    page.button('Imprimir').click();
    expect(print).toHaveBeenCalledOnce();
    print.mockRestore();
  });
});
