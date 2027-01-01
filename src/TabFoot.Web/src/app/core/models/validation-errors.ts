import { ApiError } from './api-error';

/** Validation messages of a 400 response by field name, always in lower case. */
export function readValidationErrors(error: unknown): ReadonlyMap<string, readonly string[]> {
  const result = new Map<string, readonly string[]>();
  const details = isApiError(error) ? error.details : null;
  const errors = isRecord(details) ? details['errors'] : null;

  if (isRecord(errors)) {
    for (const [field, messages] of Object.entries(errors)) {
      if (Array.isArray(messages)) {
        result.set(
          field.toLowerCase(),
          messages.filter((message): message is string => typeof message === 'string'),
        );
      }
    }
  }

  return result;
}

/** Text that is safe to show to the user for a failed request. */
export function readErrorMessage(error: unknown): string {
  if (!isApiError(error)) {
    return 'Não foi possível concluir a operação.';
  }

  if (error.status === 403) {
    return 'Você não tem permissão para esta ação.';
  }

  if (error.status === 404) {
    return 'Registro não encontrado.';
  }

  if (error.status === 409 && isRecord(error.details)) {
    const detail = error.details['detail'];

    if (typeof detail === 'string' && detail) {
      return detail;
    }
  }

  return error.message;
}

export function isApiError(error: unknown): error is ApiError {
  return (
    isRecord(error) && typeof error['status'] === 'number' && typeof error['message'] === 'string'
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
