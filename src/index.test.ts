import { describe, expect, it } from 'bun:test';
import { app } from './index';

describe('Server & API Tests', () => {
  it('GET / should return health status ok', async () => {
    const response = await app.handle(new Request('http://localhost/'));
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.status).toBe('ok');
  });

  describe('POST /api/users - Registration validation', () => {
    it('should return 422 for invalid email', async () => {
      const response = await app.handle(
        new Request('http://localhost/api/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: 'Balee',
            email: 'invalid-email',
            password: 'rahasia',
          }),
        })
      );
      expect(response.status).toBe(422);
      const data = await response.json();
      expect(data.type).toBe('validation');
    });

    it('should return 422 for password shorter than 4 chars', async () => {
      const response = await app.handle(
        new Request('http://localhost/api/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: 'Balee',
            email: 'balee@localhost.com',
            password: '123',
          }),
        })
      );
      expect(response.status).toBe(422);
    });

    it('should pass validation and return database query error (since database is unconfigured)', async () => {
      const response = await app.handle(
        new Request('http://localhost/api/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: 'Balee',
            email: 'balee@localhost.com',
            password: 'rahasia',
          }),
        })
      );
      // It should hit the try-catch block and return 400 Bad Request
      expect(response.status).toBe(400);
      const data = await response.json();
      expect(data.error).toContain('Failed query');
    });
  });
});
