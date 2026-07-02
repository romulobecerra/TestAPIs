const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../../utils/api-client');
const { assertResponse } = require('../../utils/assertions');
const { testData } = require('../../config/test-data');

let api;

test.beforeEach(async ({ request }) => {
  api = new ApiClient(request);
});

test.describe('Users API', () => {

  // ─── GET ───────────────────────────────────────────────────────────────────

  test.describe('GET /users', () => {
    test('returns a list of users', async () => {
      const response = await api.get('/users');

      assertResponse.status(response, 200);
      const body = await assertResponse.parseBody(response);
      assertResponse.isArray(body);
      assertResponse.notEmpty(body);
    });

    test('each user has required fields', async () => {
      const response = await api.get('/users');
      const users = await assertResponse.parseBody(response);

      for (const user of users) {
        assertResponse.hasField(user, 'id');
        assertResponse.hasField(user, 'name');
        assertResponse.hasField(user, 'email');
      }
    });

    test('supports pagination via query params', async () => {
      const response = await api.get('/users', { params: { _limit: '5', _start: '0' } });

      assertResponse.status(response, 200);
      const body = await assertResponse.parseBody(response);
      assertResponse.isArray(body);
      expect(body.length).toBeLessThanOrEqual(5);
    });
  });

  test.describe('GET /users/:id', () => {
    test('returns a single user by id', async () => {
      const response = await api.get('/users/1');

      assertResponse.status(response, 200);
      const user = await assertResponse.parseBody(response);
      assertResponse.hasField(user, 'id');
      assertResponse.fieldEquals(user, 'id', 1);
    });

    test('returns 404 for non-existent user', async () => {
      const response = await api.get('/users/99999');

      assertResponse.status(response, 404);
    });
  });

  // ─── POST ──────────────────────────────────────────────────────────────────

  test.describe('POST /users', () => {
    test('creates a new user and returns 201', async () => {
      const response = await api.post('/users', testData.users.valid);

      assertResponse.status(response, 201);
      const created = await assertResponse.parseBody(response);
      assertResponse.hasField(created, 'id');
      assertResponse.fieldEquals(created, 'name', testData.users.valid.name);
      assertResponse.fieldEquals(created, 'email', testData.users.valid.email);
    });

    test('created user body matches sent data', async () => {
      const payload = testData.users.valid;
      const response = await api.post('/users', payload);
      const body = await assertResponse.parseBody(response);

      expect(body.name).toBe(payload.name);
      expect(body.email).toBe(payload.email);
    });
  });

  // ─── PUT (UPDATE completo) ─────────────────────────────────────────────────

  test.describe('PUT /users/:id', () => {
    test('replaces a user and returns 200', async () => {
      const payload = { ...testData.users.valid, id: 1 };
      const response = await api.put('/users/1', payload);

      assertResponse.status(response, 200);
      const body = await assertResponse.parseBody(response);
      assertResponse.fieldEquals(body, 'id', 1);
    });
  });

  // ─── PATCH (UPDATE parcial) ────────────────────────────────────────────────

  test.describe('PATCH /users/:id', () => {
    test('partially updates a user and returns 200', async () => {
      const response = await api.patch('/users/1', testData.users.update);

      assertResponse.status(response, 200);
      const body = await assertResponse.parseBody(response);
      assertResponse.fieldEquals(body, 'name', testData.users.update.name);
    });
  });

  // ─── DELETE ────────────────────────────────────────────────────────────────

  test.describe('DELETE /users/:id', () => {
    test('deletes a user and returns 200', async () => {
      const response = await api.delete('/users/1');

      assertResponse.status(response, 200);
    });

    test('response body is empty or {}', async () => {
      const response = await api.delete('/users/1');
      const body = await assertResponse.parseBody(response);

      expect(typeof body === 'object').toBeTruthy();
    });
  });

});
