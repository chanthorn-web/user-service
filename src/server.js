import 'dotenv/config';
import app from './app.js';
import { prisma } from './db/prisma.js';

const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () =>
  console.log(`User-Service up on http://0.0.0.0:${PORT}`)
);

process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  server.close(() => process.exit(0));
});
