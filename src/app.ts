import express from 'express';
import { TodoService } from './services/todo.service';
import { buildTodoRouter } from './routes/todo.routes';

export function createApp() {
  const app = express();
  app.use(express.json());

  const todoService = new TodoService();
  app.use('/todos', buildTodoRouter(todoService));

  app.get('/health', (_req, res) => res.json({ ok: true }));

  return app;
}

const app = createApp();
export default app;
