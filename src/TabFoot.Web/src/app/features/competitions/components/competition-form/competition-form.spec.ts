import { openPage } from '../../competitions.testing';

describe('CompetitionForm', () => {
  it('shows the required fields and focuses the first one', async () => {
    const page = await openPage('/app/competitions/new');
    expect(page.element.textContent).not.toContain('Informe a descrição.');

    page.button('Salvar').click();
    await page.settle();

    expect(page.element.textContent).toContain('Informe a descrição.');
    expect(page.element.textContent).toContain('Informe a data de início.');
    expect(document.activeElement?.id).toBe('description');
    page.http.expectNone({ method: 'POST' });
  });

  it('checks the rules between fields and the limits', async () => {
    const page = await openPage('/app/competitions/new');
    page.type('#description', 'Copa');
    page.type('#start-date', '2026-02-10');
    page.type('#end-date', '2026-02-09');
    page.type('#win-points', '1');
    page.type('#draw-points', '256');
    page.button('Salvar').click();
    await page.settle();

    expect(page.element.querySelector('#end-date-error')?.textContent).toContain(
      'não pode ser anterior',
    );
    expect(page.element.querySelector('#win-points-error')?.textContent).toContain(
      'deve ser MAIOR',
    );
    expect(page.element.querySelector('#draw-points-error')?.textContent).toContain('de 0 a 255');
    page.http.expectNone({ method: 'POST' });
  });

  it('shows API errors below the field, the others in an alert, and keeps the values', async () => {
    const page = await openPage('/app/competitions/new');
    page.type('#description', 'Copa');
    page.type('#start-date', '2026-01-01');
    page.type('#end-date', '2026-02-01');
    page.button('Salvar').click();
    await page.settle();

    page.http
      .expectOne({ method: 'POST' })
      .flush(
        { errors: { Descricao: ['Descrição recusada.'], Outro: ['Outra regra.'] } },
        { status: 400, statusText: 'Bad Request' },
      );
    await page.settle();

    expect(page.element.querySelector('#description-error')?.textContent).toContain(
      'Descrição recusada.',
    );
    expect(page.element.querySelector('c-alert')?.textContent).toContain('Outra regra.');
    expect(page.element.querySelector<HTMLInputElement>('#description')?.value).toBe('Copa');
    expect(document.activeElement?.id).toBe('description');
  });
});
