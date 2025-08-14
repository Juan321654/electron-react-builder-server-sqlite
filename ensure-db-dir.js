// ensure-db-dir.js
// This script ensures the database directory exists before building

const { getDatabasePath } = require('./server/utils/paths');

try {
  console.log('Ensuring database directory exists...');
  const dbPath = getDatabasePath();
  console.log(`Database directory ensured at: ${dbPath}`);
} catch (error) {
  console.error('Failed to create database directory:', error);
  process.exit(1);
}
