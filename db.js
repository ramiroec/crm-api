// db.js
const { Pool } = require('pg');

const pool = new Pool({
  connectionString:
    'postgresql://neondb_owner:npg_No1T9EQlurih@ep-twilight-resonance-a4b5tbam-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
});

module.exports = pool;
