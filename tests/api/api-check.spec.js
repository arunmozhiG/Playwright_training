const { test, expect } = require('@playwright/test');

test('GET - Fetch post and verify response', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

  expect(response.status()).toBe(200);
  const body = await response.json();
  console.log('GET Response:', body);

  expect(body.id).toBe(1);
  expect(body.title).toBeDefined();
});

test('POST - Create new post', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: {
      title: 'Playwright API Test',
      body: 'Testing end-to-end setup',
      userId: 1
    }
  });

  expect(response.status()).toBe(201);
  const body = await response.json();
  console.log('POST Response:', body);

  expect(body.title).toBe('Playwright API Test');
});