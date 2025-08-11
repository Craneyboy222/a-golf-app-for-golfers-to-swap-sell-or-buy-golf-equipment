import fs from 'fs';
import path from 'path';

const auditLogStream = fs.createWriteStream(path.join(__dirname, '../../logs/audit.log'), { flags: 'a' });

export const auditLog = (message: string) => {
  const timestamp = new Date().toISOString();
  auditLogStream.write(`[${timestamp}] ${message}\n`);
};