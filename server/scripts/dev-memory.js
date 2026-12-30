// Local development helper: starts a throwaway in-memory MongoDB and the API
// server, so you can try the app without creating an Atlas cluster first.
//
//   npm run dev:memory          (API on :4000, then run `npm run dev:web` in another terminal)
//
// Data disappears when this process stops. Use Atlas (MONGODB_URI in .env) for
// anything you want to keep.

import 'dotenv/config';
import { MongoMemoryServer } from 'mongodb-memory-server';

process.env.NODE_ENV = process.env.NODE_ENV || 'development';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'local-dev-secret-change-me-0123456789';
process.env.SIGNUP_CODE = process.env.SIGNUP_CODE || 'dev-signup-code';
process.env.PORT = process.env.PORT || '4000';

console.log('[dev-memory] starting in-memory MongoDB (the first run downloads a mongod binary)...');
const mongo = await MongoMemoryServer.create();
process.env.MONGODB_URI = mongo.getUri('poker_tracker');
console.log('[dev-memory] MongoDB ready');

const { config } = await import('../src/config.js');
const { connectDb, disconnectDb } = await import('../src/db.js');
const { createApp } = await import('../src/app.js');

await connectDb(config.mongoUri);
const app = createApp();
const server = app.listen(config.port, () => {
  console.log(`[dev-memory] API listening on http://localhost:${config.port}`);
  console.log(`[dev-memory] signup code: ${process.env.SIGNUP_CODE}`);
  console.log('[dev-memory] start the React dev server with "npm run dev:web" and open http://localhost:5173');
});

async function shutdown() {
  server.close(async () => {
    await disconnectDb();
    await mongo.stop();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 5000).unref();
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
