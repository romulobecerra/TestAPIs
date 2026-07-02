const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../../utils/api-client');
const { assertResponse } = require('../../utils/assertions');
const { testData } = require('../../config/test-data');

let api;

test.beforeEach(async ({ request }) => {
  api = new ApiClient(request);
});

test.describe('Posts API', () => {

  // ─── GET ───────────────────────────────────────────────────────────────────

  test.describe('GET /posts', () => {
    test('returns a list of posts', async () => {
      const response = await api.get('/posts');

      assertResponse.status(response, 200);
      const body = await assertResponse.parseBody(response);
      assertResponse.isArray(body);
      assertResponse.notEmpty(body);
    });

    test('filter posts by userId', async () => {
      const response = await api.get('/posts', { params: { userId: '1' } });

      assertResponse.status(response, 200);
      const posts = await assertResponse.parseBody(response);
      assertResponse.isArray(posts);
      posts.forEach(post => assertResponse.fieldEquals(post, 'userId', 1));
    });
  });

  test.describe('GET /posts/:id', () => {
    test('returns a single post', async () => {
      const response = await api.get('/posts/1');

      assertResponse.status(response, 200);
      const post = await assertResponse.parseBody(response);
      assertResponse.fieldEquals(post, 'id', 1);
      assertResponse.hasField(post, 'title');
      assertResponse.hasField(post, 'body');
    });

    test('returns 404 for non-existent post', async () => {
      const response = await api.get('/posts/99999');

      assertResponse.status(response, 404);
    });
  });

  test.describe('GET /posts/:id/comments', () => {
    test('returns comments for a post', async () => {
      const response = await api.get('/posts/1/comments');

      assertResponse.status(response, 200);
      const comments = await assertResponse.parseBody(response);
      assertResponse.isArray(comments);
    });
  });

  // ─── POST ──────────────────────────────────────────────────────────────────

  test.describe('POST /posts', () => {
    test('creates a new post and returns 201', async () => {
      const response = await api.post('/posts', testData.posts.valid);

      assertResponse.status(response, 201);
      const created = await assertResponse.parseBody(response);
      assertResponse.hasField(created, 'id');
      assertResponse.fieldEquals(created, 'title', testData.posts.valid.title);
      assertResponse.fieldEquals(created, 'userId', testData.posts.valid.userId);
    });
  });

  // ─── PUT ───────────────────────────────────────────────────────────────────

  test.describe('PUT /posts/:id', () => {
    test('fully replaces a post and returns 200', async () => {
      const payload = { ...testData.posts.valid, id: 1 };
      const response = await api.put('/posts/1', payload);

      assertResponse.status(response, 200);
      const body = await assertResponse.parseBody(response);
      assertResponse.fieldEquals(body, 'id', 1);
      assertResponse.fieldEquals(body, 'title', payload.title);
    });
  });

  // ─── PATCH ─────────────────────────────────────────────────────────────────

  test.describe('PATCH /posts/:id', () => {
    test('partially updates a post and returns 200', async () => {
      const response = await api.patch('/posts/1', testData.posts.update);

      assertResponse.status(response, 200);
      const body = await assertResponse.parseBody(response);
      assertResponse.fieldEquals(body, 'title', testData.posts.update.title);
    });
  });

  // ─── DELETE ────────────────────────────────────────────────────────────────

  test.describe('DELETE /posts/:id', () => {
    test('deletes a post and returns 200', async () => {
      const response = await api.delete('/posts/1');

      assertResponse.status(response, 200);
    });
  });

});
