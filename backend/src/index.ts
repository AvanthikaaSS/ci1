import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import apiRouter from './routes/api';
import {
  checkOllamaHealth,
  getQwenModel
} from './services/ai/ollamaService';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173'], credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// API Routes
app.use('/api', apiRouter);

// Health check
app.get('/health', async (_req, res) => {

  const ollamaAvailable =
    await checkOllamaHealth();

  res.json({
    status: 'ok',

    service:
      'Curriculum Intelligence Platform API',

    version:
      '1.0.0',

    timestamp:
      new Date().toISOString(),

    ai: {
      provider: 'Ollama',
      model: getQwenModel(),
      available: ollamaAvailable,
      local: true
    }
  });
});

// Error handling middleware
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('[Error]', err.message, err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'An unexpected error occurred'
  });
});

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ success: false, error: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`\n🎓 Curriculum Intelligence Platform API`);
  console.log(`📡 Server running on http://localhost:${PORT}`);
  console.log(`🤖 AI Mode: Local Ollama / Qwen3`);
  console.log(`🧠 Qwen Model: ${getQwenModel()}`);
  console.log(`📊 Demo data loaded: 4 institutions, 27 skills, 21 evidence records, 10 findings`);
  console.log(`\nAvailable endpoints:`);
  console.log(`  GET  /health`);
  console.log(`  GET  /api/dashboard`);
  console.log(`  POST /api/curriculum/upload`);
  console.log(`  GET  /api/gaps`);
  console.log(`  GET  /api/skills`);
  console.log(`  GET  /api/evidence`);
  console.log(`  POST /api/simulations`);
  console.log(`  POST /api/reviews`);
  console.log(`  GET  /api/audit`);
  console.log(`  GET  /api/reports\n`);
});

export default app;
