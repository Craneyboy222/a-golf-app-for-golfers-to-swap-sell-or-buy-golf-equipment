import { exec } from 'child_process';
import { logError, logInfo } from './logger';

export const backupDatabase = (backupPath: string) => {
  const command = `pg_dump $DATABASE_URL > ${backupPath}`;
  exec(command, (err, stdout, stderr) => {
    if (err) {
      logError('Backup error', err);
      return;
    }
    if (stderr) {
      logError('Backup stderr', stderr);
      return;
    }
    logInfo('Backup completed successfully', stdout);
  });
};