/* Validation types */

/**
 * Represents a validation error.
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Represents a response for validation errors.
 */
export interface ValidationErrorResponse {
  errors: ValidationError[];
}