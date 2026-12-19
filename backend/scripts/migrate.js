// backend/scripts/migrate.js
const fs = require('fs');
const path = require('path');
const { pool } = require('../src/utils/db');
const logger = require('../src/utils/logger');

const runMigrations = async () => {
  try {
    // Read schema
    const schema = fs.readFileSync(path.join(__dirname, '../..', 'database', 'schema.sql'), 'utf8');

    logger.info('Running database migrations...');

    await pool.query(schema);

    logger.info('Database migrations completed successfully');
    process.exit(0);
  } catch (err) {
    logger.error('Migration failed', { err });
    process.exit(1);
  }
};

const rollbackMigrations = async () => {
  try {
    const dropTables = `
      DROP TABLE IF EXISTS audit_logs CASCADE;
      DROP TABLE IF EXISTS medical_notes CASCADE;
      DROP TABLE IF EXISTS doctor_availability CASCADE;
      DROP TABLE IF EXISTS appointments CASCADE;
      DROP TABLE IF EXISTS doctors CASCADE;
      DROP TABLE IF EXISTS patients CASCADE;
      DROP TABLE IF EXISTS users CASCADE;
    `;

    logger.info('Rolling back database migrations...');

    await pool.query(dropTables);

    logger.info('Database rollback completed successfully');
    process.exit(0);
  } catch (err) {
    logger.error('Rollback failed', { err });
    process.exit(1);
  }
};

const action = process.argv[2];

if (action === '--rollback') {
  rollbackMigrations();
} else {
  runMigrations();
}
