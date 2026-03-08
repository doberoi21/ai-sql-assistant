import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { pool } from './db/pool.js';
import queryRoutes from './routes/query.routes.js';

const app = express();

app.use(
  cors({
    origin: env.frontendUrl
  })
);
app.use(express.json());

app.use('/api', queryRoutes);

app.get('/', (_req, res) => {
  res.json({ message: 'AI SQL Assistant backend is running.' });
});

async function startServer() {
  try {
    await pool.query('SELECT 1');
    app.listen(env.port, () => {
      console.log(`Backend listening on http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error('Failed to start backend:', error.message);
    process.exit(1);
  }
}

startServer();
