const { test, expect } = require('@playwright/test');
const { runQuery } = require('../../database/dbHelper');
const { runDatabricksQuery } = require('../../database/databricksHelper');

test.describe('Customers Table - End-to-End Data Validation', () => {

  test('TC01 - Verify total row count in Databricks is greater than 0', async () => {
    const rows = await runDatabricksQuery(
      'SELECT COUNT(*) AS total_count FROM dbt_tutorial_dev.source.customers'
    );
    const totalCount = Number(rows[0].total_count);

    console.log('Databricks Total Count:', totalCount);
    expect(totalCount).toBeGreaterThan(0);
  });

  test('TC02 - Verify customer 10009 details in Databricks', async () => {
    const rows = await runDatabricksQuery(
      'SELECT * FROM dbt_tutorial_dev.source.customers WHERE CUSTOMERID = 10009'
    );

    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      CUSTOMERID: 10009,
      FIRSTNAME: 'Mia',
      LASTNAME: 'Jackson',
      CITY: 'Los Angeles',
    });
  });

  test('TC03 - Verify no duplicate CUSTOMERIDs exist in Databricks', async () => {
    const rows = await runDatabricksQuery(`
      SELECT CUSTOMERID, COUNT(*) AS cnt
      FROM dbt_tutorial_dev.source.customers
      GROUP BY CUSTOMERID
      HAVING COUNT(*) > 1
    `);

    expect(rows).toHaveLength(0);
  });

  test('TC04 - Verify no NULL values in mandatory columns', async () => {
    const rows = await runDatabricksQuery(`
      SELECT COUNT(*) AS null_count
      FROM dbt_tutorial_dev.source.customers
      WHERE CUSTOMERID IS NULL
         OR FIRSTNAME IS NULL
         OR LASTNAME IS NULL
         OR EMAIL IS NULL
    `);

    expect(Number(rows[0].null_count)).toBe(0);
  });

  test('TC05 - Reconcile total row count between SQL Server and Databricks', async () => {
    const sqlRows = await runQuery(
      'SELECT COUNT(*) AS total_count FROM [master].[dbo].[CUSTOMERS]'
    );
    const dbxRows = await runDatabricksQuery(
      'SELECT COUNT(*) AS total_count FROM dbt_tutorial_dev.source.customers'
    );

    const sqlCount = Number(sqlRows[0].total_count);
    const dbxCount = Number(dbxRows[0].total_count);

    console.log(`SQL Server: ${sqlCount} | Databricks: ${dbxCount}`);
    expect(dbxCount).toBe(sqlCount);
  });

});