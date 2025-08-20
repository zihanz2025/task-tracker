const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'tracker_user',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'tasktracker',
  port: process.env.DB_PORT || 5433
});

async function setupDatabase() {
  try {
    console.log('Dropping old tables if they exist...');

    await pool.query(`DROP TABLE IF EXISTS timelogs`);
    await pool.query(`DROP TABLE IF EXISTS tasks`);
    await pool.query(`DROP TABLE IF EXISTS tags`);
    await pool.query(`DROP TABLE IF EXISTS users`);

    console.log('Creating tables...');

    // Users table
    await pool.query(`
      CREATE TABLE users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100),
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL
      );
    `);

    // Tags table
    await pool.query(`
    CREATE TABLE tags (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        name VARCHAR(50) UNIQUE NOT NULL
    );
    `);

    // Tasks table
    await pool.query(`
      CREATE TABLE tasks (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        title VARCHAR(255),
        description TEXT,
        deadline TIMESTAMP,
        tag_id INTEGER REFERENCES tags(id),
        completed BOOLEAN DEFAULT FALSE
      );
    `);

    // TimeLogs table
    await pool.query(`
      CREATE TABLE timelogs (
        id SERIAL PRIMARY KEY,
        task_id INTEGER REFERENCES tasks(id),
        user_id INTEGER REFERENCES users(id),
        start_time TIMESTAMP,
        end_time TIMESTAMP,
        duration INTEGER
      );
    `);

    console.log('✅ Fresh database setup complete!');
  } catch (err) {
    console.error('❌ Error setting up database:', err);
  } finally {
    pool.end();
  }
}

// Run the setup
setupDatabase();
