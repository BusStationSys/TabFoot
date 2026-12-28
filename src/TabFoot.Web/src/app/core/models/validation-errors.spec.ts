import { ApiError } from './api-error';
import { readErrorMessage, readValidationErrors } from './validation-errors';

const apiError = (status: number, details: unknown): ApiError => ({
  status,
  message: 'Mensagem genérica.',
  details,
});

describe('validation errors', () => {
  it('reads the messages without regard to the case of the field', () => {
    const errors = readValidationErrors(
      apiError(400, { errors: { DataTermino: ['Data inválida.'] } }),
    );

    expect(errors.get('datatermino')).toEqual(['Data inválida.']);
  });

  it('returns no messages for an unexpected body', () => {
    expect(readValidationErrors(apiError(400, '<html></html>')).size).toBe(0);
    expect(readValidationErrors(null).size).toBe(0);
  });

  it('shows the detail of a conflict only', () => {
    expect(readErrorMessage(apiError(409, { detail: 'Registro em uso.' }))).toBe(
      'Registro em uso.',
    );
    expect(readErrorMessage(apiError(500, { detail: 'SqlException' }))).toBe('Mensagem genérica.');
    expect(readErrorMessage(apiError(404, null))).toBe('Registro não encontrado.');
  });
});
