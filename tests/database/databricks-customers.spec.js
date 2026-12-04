const { test, expect } = require('@playwright/test');
const { runDatabricksQuery } = require('../../database/databricksHelper');

test('Verify customer 10009 in Databricks', async () => {
  const rows = await runDatabricksQuery(
    'SELECT * FROM dbt_tutorial_dev.source.customers WHERE CUSTOMERID = 10009'
  );

  console.log('Databricks Customer 10009:', rows);

  expect(rows).toHaveLength(1);
  expect(rows[0]).toMatchObject({
    CUSTOMERID: 10009,
    FIRSTNAME: 'Mia',
    LASTNAME: 'Jackson',
    CITY: 'Los Angeles',
  });
});