import app from './src/app.js';
import { env, validateEnv } from './src/config/env.js';
import prisma from './src/config/prisma.js';

validateEnv();

const server = app.listen(env.port, () => {
  console.log(`Server running in ${env.nodeEnv} mode on http://localhost:${env.port}`);
});

async function shutdown(signal) {
  console.log(`\nReceived ${signal}. Closing HTTP server and Prisma connection...`);
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
