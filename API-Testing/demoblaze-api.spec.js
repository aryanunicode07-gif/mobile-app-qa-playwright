const { test, expect } = require('@playwright/test');

const API_URL = 'https://api.demoblaze.com';

test.describe('DemoBlaze API Automation Suite', () => {
  test('API-01: GET /entries returns 200 and product items', async ({ request }) => {
    const res = await request.get(`${API_URL}/entries`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body.Items)).toBe(true);
    expect(body.Items.length).toBeGreaterThan(0);
    expect(body.Items[0]).toHaveProperty('title');
    expect(body.Items[0]).toHaveProperty('price');
  });

  test('API-02: POST /bycat filters products by notebook category', async ({ request }) => {
    const res = await request.post(`${API_URL}/bycat`, {
      data: { cat: 'notebook' },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body.Items)).toBe(true);
    expect(body.Items.length).toBeGreaterThan(0);
    for (const item of body.Items) {
      expect(item.cat).toBe('notebook');
    }
  });

  test('API-03: POST /view returns single product details for id=1', async ({ request }) => {
    const res = await request.post(`${API_URL}/view`, {
      data: { id: 1 },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.id).toBe(1);
    expect(body.title).toContain('Samsung galaxy s6');
  });

  test('API-04: POST /login rejects invalid password cleanly', async ({ request }) => {
    const res = await request.post(`${API_URL}/login`, {
      data: { username: 'testuser', password: 'wrongpassword' },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.errorMessage).toBeDefined();
  });
});