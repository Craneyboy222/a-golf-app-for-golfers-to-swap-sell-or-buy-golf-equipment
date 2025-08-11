export interface IAuditLogEntry {
  timestamp: string;
  message: string;
}

export interface IRateLimitOptions {
  windowMs: number;
  max: number;
  message: string;
}