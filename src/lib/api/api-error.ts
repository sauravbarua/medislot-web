export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
  ) {
    super(code);
    this.name = 'ApiError';
  }

  static from(status: number, body: unknown): ApiError {
    const code =
      typeof body === 'object' && body !== null && 'code' in body
        ? String(body.code)
        : 'INTERNAL_ERROR';
    return new ApiError(status, code);
  }
}
