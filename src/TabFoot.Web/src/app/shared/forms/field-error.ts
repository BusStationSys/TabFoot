interface FieldStatus {
  touched(): boolean;
  errors(): readonly { readonly message?: string }[];
}

/** First error of a Signal Forms field that the user already touched, or `null`. */
export function fieldError(field: () => FieldStatus): string | null {
  const status = field();

  return status.touched() ? (status.errors()[0]?.message ?? null) : null;
}
