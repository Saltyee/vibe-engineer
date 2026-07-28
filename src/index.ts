import { Elysia } from 'elysia';
import { db } from './db';
import { users } from './db/schema';
import { usersRoutes } from './routes/users-routes';

export const app = new Elysia()
  .get('/', () => ({ status: 'ok', message: 'Elysia + Drizzle + MySQL is running!' }))
  .get('/users', async () => {
    try {
      return await db.select().from(users);
    } catch (error) {
      return { 
        error: 'Database connection failed.',
        details: error instanceof Error ? error.message : String(error)
      };
    }
  })
  .use(usersRoutes)
  .listen(3000);

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);
