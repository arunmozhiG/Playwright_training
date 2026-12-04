const { test, expect } = require('@playwright/test');
const { runQuery } = require('../../database/dbHelper');

test('Verify SQL Server connection', async () => {
  const rows = await runQuery('SELECT GETDATE() AS CurrentTime');
  console.log('Database Response:', rows);

  expect(rows.length).toBeGreaterThan(0);
  expect(rows[0].CurrentTime).toBeDefined();
});