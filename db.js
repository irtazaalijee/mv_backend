const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',       // default username
  host: 'localhost',      // PostgreSQL server host
  database: 'multi_vendor_app',  // your db name
  password: 'admin',      // your password
  port: 5432,             // default PostgreSQL port
});

pool.connect()
  .then(() => console.log('✅ Connected to PostgreSQL'))
  .catch(err => console.error('❌ Connection error', err));

module.exports = pool;
