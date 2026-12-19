// backend/scripts/seed.js
const fs = require('fs');
const path = require('path');
const { pool } = require('../src/utils/db');
const logger = require('../src/utils/logger');

const seedDatabase = async () => {
  try {
    // Read seed data
    const seeds = fs.readFileSync(path.join(__dirname, '../..', 'database', 'seeds.sql'), 'utf8');

    logger.info('Seeding database with sample data...');

    // Split and execute each statement
    const statements = seeds.split(';').filter(stmt => stmt.trim());

    for (const statement of statements) {
      if (statement.trim()) {
        await pool.query(statement);
      }
    }

    logger.info('Database seeded successfully');
    process.exit(0);
  } catch (err) {
    logger.error('Seeding failed', { err });
    process.exit(1);
  }
};

seedDatabase();
