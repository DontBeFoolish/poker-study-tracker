import 'dotenv/config';
import { assertServerEnv, config } from './config.js';
import { connectDb, disconnectDb } from './db.js';
import { createApp } from './app.js';

async function main() {
  assertServerEnv();
  await connectDb(config.mongoUri);
  if (!config.isTest) {
    console.log('[db] connected');
    if (!config.signupCode) console.warn('[auth] SIGNUP_CODE is empty — registration is closed.');
  }
  const app = createApp();
  const server = app.listen(config.port, () => {
    console.log(`[server] listening on http://localhost:${config.port} (${config.isProd ? 'production' : 'development'})`);
  });

  let closing = false;
  async function shutdown(signal) {
    if (closing) return;
    closing = true;
    console.log(`[server] ${signal} received, shutting down`);
    server.close(async () => {
      await disconnectDb();
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 8000).unref();
  }
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

main().catch((err) => {
  console.error('[fatal]', err.message || err);
  process.exit(1);
});
