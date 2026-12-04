require('dotenv').config();
const sql = require('mssql');

const dbConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  options: {
    encrypt: true,
    trustServerCertificate: true
  }
};

async function runQuery(query) {
  let pool;
  try {
    pool = await sql.connect(dbConfig);
    const result = await pool.request().query(query);
    return result.recordset;
  } catch (err) {
    console.error('SQL Connection Error:', err);
    throw err;
  } finally {
    if (pool) {
      await pool.close();
    }
  }
}

module.exports = { runQuery };