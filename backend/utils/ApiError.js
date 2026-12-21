export class ApiError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.status = statusCode;
    Error.captureStackTrace?.(this, this.constructor);
  }
}

export const createApiError = (message, statusCode = 500) =>
  new ApiError(message, statusCode);

export const NotFoundError = (message = 'Resource not found') =>
  new ApiError(message, 404);

export const BadRequestError = (message = 'Bad request') =>
  new ApiError(message, 400);

export const UnauthorizedError = (message = 'Unauthorized') =>
  new ApiError(message, 401);

export const InternalServerError = (message = 'Internal server error') =>
  new ApiError(message, 500);
