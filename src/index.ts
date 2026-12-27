import { createApp } from './app.js';
import { env } from './config/env.js';

const app = createApp();

const server = app.listen(env.PORT, () => {
  console.log(`[server] API listening on http://localhost:${env.PORT}`);
  console.log(`[server] Health check: http://localhost:${env.PORT}/api/health`);
});

function shutdown(signal: string) {
  console.log(`[server] ${signal} received, closing server...`);
  server.close(() => process.exit(0));
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
