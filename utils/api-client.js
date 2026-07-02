/**
 * Wrapper sobre el request context de Playwright.
 * Centraliza headers comunes, autenticación y logging.
 */
class ApiClient {
  constructor(request, options = {}) {
    this.request = request;
    this.baseURL = options.baseURL || process.env.BASE_URL || '';
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...options.headers,
    };

    if (process.env.AUTH_TOKEN) {
      this.defaultHeaders['Authorization'] = `Bearer ${process.env.AUTH_TOKEN}`;
    }
  }

  _buildOptions(extraOptions = {}) {
    return {
      headers: { ...this.defaultHeaders, ...extraOptions.headers },
      ...extraOptions,
    };
  }

  async get(endpoint, options = {}) {
    const params = options.params
      ? '?' + new URLSearchParams(options.params).toString()
      : '';
    return this.request.get(`${endpoint}${params}`, this._buildOptions(options));
  }

  async post(endpoint, body, options = {}) {
    return this.request.post(endpoint, {
      ...this._buildOptions(options),
      data: body,
    });
  }

  async put(endpoint, body, options = {}) {
    return this.request.put(endpoint, {
      ...this._buildOptions(options),
      data: body,
    });
  }

  async patch(endpoint, body, options = {}) {
    return this.request.patch(endpoint, {
      ...this._buildOptions(options),
      data: body,
    });
  }

  async delete(endpoint, options = {}) {
    return this.request.delete(endpoint, this._buildOptions(options));
  }
}

module.exports = { ApiClient };
