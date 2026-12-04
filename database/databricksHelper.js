require('dotenv').config();
const { DBSQLClient } = require('@databricks/sql');

async function runDatabricksQuery(query) {
  const client = new DBSQLClient();

  await client.connect({
    token: process.env.DATABRICKS_TOKEN,
    host: process.env.DATABRICKS_HOST,
    path: process.env.DATABRICKS_PATH
  });

  const session = await client.openSession();
  try {
    const queryOperation = await session.executeStatement(query, { runAsync: true });
    const result = await queryOperation.fetchAll();
    await queryOperation.close();
    return result;
  } finally {
    await session.close();
    await client.close();
  }
}

module.exports = { runDatabricksQuery };