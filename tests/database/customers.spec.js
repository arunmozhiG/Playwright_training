const { test, expect } = require('@playwright/test');
const { runQuery } = require('../../database/dbHelper');

test('Verify specific customer with ID 10009', async () => {
  const rows = await runQuery("SELECT * FROM [master].[dbo].[CUSTOMERS] WHERE CUSTOMERID = '10009'");

  expect(rows).toHaveLength(1);
  expect(rows[0]).toMatchObject({
    CUSTOMERID: '10009',
    FIRSTNAME: 'Mia',
    LASTNAME: 'Jackson',
    CITY: 'Los Angeles',
  });
});