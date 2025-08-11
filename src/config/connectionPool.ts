/* Connection pool configuration */

export const DB_CONNECTION_POOL_CONFIG = {
  max: 20, // Maximum number of connections
  min: 4, // Minimum number of connections
  idleTimeoutMillis: 30000, // 30 seconds
  connectionTimeoutMillis: 2000 // 2 seconds
};
