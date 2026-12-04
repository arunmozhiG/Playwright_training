const { test, expect } = require('@playwright/test');
const { runDatabricksQuery } = require('../../database/databricksHelper');

test('Verify Databricks SQL connection', async () => {
  const rows = await runDatabricksQuery('SELECT 1 AS test_value');
  console.log('Databricks Response:', rows);

  expect(rows.length).toBeGreaterThan(0);
  expect(rows[0].test_value).toBe(1);
});