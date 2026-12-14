export interface ApiError {
  readonly status: number;
  readonly message: string;
  readonly title?: string;
  readonly details?: unknown;
}
