import { Pool } from 'pg';

class ConnectionPoolService {
  private static instance: Pool;

  static getInstance() {
    if (!ConnectionPoolService.instance) {
      ConnectionPoolService.instance = new Pool({
        max: 20, // Maximum number of connections
        idleTimeoutMillis: 30000, // 30 seconds
        connectionTimeoutMillis: 2000, // 2 seconds
      });
    }
    return ConnectionPoolService.instance;
  }
}

export default ConnectionPoolService.getInstance();