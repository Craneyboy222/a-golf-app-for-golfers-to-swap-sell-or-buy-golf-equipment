import { exec } from 'child_process';
import path from 'path';

class BackupService {
  private backupPath: string;

  constructor() {
    this.backupPath = path.join(__dirname, '../backups');
  }

  createBackup() {
    exec(`pg_dump -U postgres -F c -b -v -f ${this.backupPath}/backup.dump`, (err, stdout, stderr) => {
      if (err) {
        console.error('Backup error: ', stderr);
        throw new Error('Failed to create backup');
      }
      console.log('Backup output: ', stdout);
    });
  }

  restoreBackup() {
    exec(`pg_restore -U postgres -d mydb ${this.backupPath}/backup.dump`, (err, stdout, stderr) => {
      if (err) {
        console.error('Restore error: ', stderr);
        throw new Error('Failed to restore backup');
      }
      console.log('Restore output: ', stdout);
    });
  }
}

export default new BackupService();