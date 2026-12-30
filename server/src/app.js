import express from 'express';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { rateLimit } from 'express-rate-limit';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { config } from './config.js';
import { AppError } from './errors.js';
import { requireAuth } from './middleware/auth.js';
import { errorHandler } from './middleware/error.js';
import authRoutes from './routes/auth.js';
import trackerRoutes from './routes/tracker.js';

const PUBLIC_DIR = fileURLToPath(new URL('../public', import.meta.url));
const INDEX_HTML = join(PUBLIC_DIR, 'index.html');

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 1500,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  skip: () => config.isTest,
  message: { error: 'Too many requests — slow down for a few minutes.' },
});

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  if (config.trustProxy) app.set('trust proxy', 1);

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          imgSrc: ["'self'", 'data:'],
          fontSrc: ["'self'", 'data:'],
          connectSrc: ["'self'"],
          objectSrc: ["'none'"],
          baseUri: ["'self'"],
          frameAncestors: ["'none'"],
        },
      },
      crossOriginEmbedderPolicy: false,
    })
  );
  app.use(express.json({ limit: '8mb' }));
  app.use(cookieParser());

  app.use('/api', (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });

  app.get('/api/health', (req, res) => {
    res.json({ ok: true, signupEnabled: config.allowSignup, time: new Date().toISOString() });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api', apiLimiter, requireAuth, trackerRoutes);

  // Any other /api route is a JSON 404 (never fall through to the SPA HTML).
  app.use('/api', (req, res, next) => next(new AppError(404, 'Not found')));

  if (existsSync(INDEX_HTML)) {
    app.use(
      express.static(PUBLIC_DIR, {
        index: false,
        setHeaders(res, filePath) {
          if (filePath.includes(`${join(PUBLIC_DIR, 'assets')}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      })
    );
    app.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') return next();
      res.setHeader('Cache-Control', 'no-store');
      res.sendFile(INDEX_HTML);
    });
  } else {
    app.get('/', (req, res) => {
      res
        .status(503)
        .type('text/plain')
        .send('Client build not found. Run "npm run build" first, or use "npm run dev" and open http://localhost:5173.');
    });
  }

  app.use(errorHandler);
  return app;
}
