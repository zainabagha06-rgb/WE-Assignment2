const { Pool } = require('pg');


const pool = new Pool(
  process.env.DATABASE_URL
    ? { connectionString: process.env.DATABASE_URL }
    : {
        user: 'postgres',
        password: process.env.PGPASSWORD,
        host: 'localhost',
        port: 5432,
        database: 'users_test_db',
      }
);

module.exports = pool;