const { expect } = require('@playwright/test');

/**
 * Assertions reutilizables para respuestas HTTP.
 */
const assertResponse = {
  ok(response) {
    expect(response.ok(), `Expected status 2xx but got ${response.status()}`).toBeTruthy();
  },

  status(response, expectedStatus) {
    expect(response.status(), `Expected ${expectedStatus} but got ${response.status()}`).toBe(expectedStatus);
  },

  hasField(body, field) {
    expect(body, `Expected field "${field}" to exist`).toHaveProperty(field);
  },

  fieldEquals(body, field, value) {
    expect(body[field], `Expected "${field}" to be "${value}"`).toBe(value);
  },

  isArray(body) {
    expect(Array.isArray(body), 'Expected response body to be an array').toBeTruthy();
  },

  notEmpty(body) {
    expect(body.length, 'Expected non-empty array').toBeGreaterThan(0);
  },

  async parseBody(response) {
    const text = await response.text();
    try {
      return JSON.parse(text);
    } catch {
      return text;
    }
  },
};

module.exports = { assertResponse };
