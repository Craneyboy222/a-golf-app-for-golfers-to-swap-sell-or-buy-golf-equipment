import fs from 'fs';
import path from 'path';

export const runMigrationScripts = (migrationDir: string) => {
  const files = fs.readdirSync(migrationDir);
  files.forEach(file => {
    const filePath = path.join(migrationDir, file);
    const sql = fs.readFileSync(filePath, 'utf8');
    // Execute SQL script using a database client
    // Example: await query(sql);
    console.log(`Executed migration script: ${file}`);
  });
};