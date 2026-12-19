// backend/scripts/reset.js
const { pool } = require('../src/utils/db');
const logger = require('../src/utils/logger');

const resetDatabase = async () => {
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

    logger.info('Resetting database...');
    await pool.query(dropTables);

    // Run migrations again
    const fs = require('fs');
    const path = require('path');
    const schema = fs.readFileSync(path.join(__dirname, '../..', 'database', 'schema.sql'), 'utf8');
    await pool.query(schema);

    // Seed data
    const seeds = fs.readFileSync(path.join(__dirname, '../..', 'database', 'seeds.sql'), 'utf8');
    const statements = seeds.split(';').filter(stmt => stmt.trim());

    for (const statement of statements) {
      if (statement.trim()) {
        await pool.query(statement);
      }
    }

    logger.info('Database reset completed successfully');
    process.exit(0);
  } catch (err) {
    logger.error('Reset failed', { err });
    process.exit(1);
  }
};

resetDatabase();
