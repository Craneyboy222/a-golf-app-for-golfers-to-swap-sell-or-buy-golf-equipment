/* Error types */

/**
 * Represents a generic error response.
 */
export interface ErrorResponse {
  code: number;
  message: string;
}

/**
 * Represents a not found error.
 */
export interface NotFoundError extends ErrorResponse {
  resource: string;
}

/**
 * Represents an authentication error.
 */
export interface AuthError extends ErrorResponse {
  errorType: 'InvalidCredentials' | 'TokenExpired' | 'Unauthorized';
}