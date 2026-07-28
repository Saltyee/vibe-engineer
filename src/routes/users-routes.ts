import { Elysia, t } from 'elysia';
import { registerUser } from '../services/users-services';

export const usersRoutes = new Elysia({ prefix: '/api' })
  .post('/users', async ({ body, set }) => {
    try {
      await registerUser(body);
      return { data: 'OK' };
    } catch (error) {
      set.status = 400;
      return { error: error instanceof Error ? error.message : 'Terjadi kesalahan' };
    }
  }, {
    body: t.Object({
      name: t.String({ minLength: 1 }),
      email: t.String({ format: 'email' }),
      password: t.String({ minLength: 4 }),
    })
  });
