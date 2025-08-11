import { exec } from 'child_process';
import path from 'path';

class MigrationService {
  private migrationPath: string;

  constructor() {
    this.migrationPath = path.join(__dirname, '../migrations');
  }

  runMigrations() {
    exec(`psql -f ${this.migrationPath}/up.sql`, (err, stdout, stderr) => {
      if (err) {
        console.error('Migration error: ', stderr);
        throw new Error('Failed to run migrations');
      }
      console.log('Migration output: ', stdout);
    });
  }

  rollbackMigrations() {
    exec(`psql -f ${this.migrationPath}/down.sql`, (err, stdout, stderr) => {
      if (err) {
        console.error('Rollback error: ', stderr);
        throw new Error('Failed to rollback migrations');
      }
      console.log('Rollback output: ', stdout);
    });
  }
}

export default new MigrationService();