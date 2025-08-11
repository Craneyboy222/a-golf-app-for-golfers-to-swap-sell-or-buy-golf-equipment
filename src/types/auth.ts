/* Authentication types */

/**
 * Represents user credentials for authentication.
 */
export interface UserCredentials {
  username: string;
  password: string;
}

/**
 * Represents authentication response.
 */
export interface AuthResponse {
  token: string;
  user: User;
}