import { Router } from 'express';
import prisma from '../config/prisma.js';
import authRoutes from './auth.routes.js';
import projectRoutes from './project.routes.js';

const router = Router();

router.get('/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({
      success: true,
      message: 'API and Neon database are healthy.',
      data: {
        status: 'ok',
        database: 'connected',
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      message: 'Database health check failed.',
      data: {
        status: 'degraded',
        database: 'disconnected',
        error: error.message,
      },
    });
  }
});

router.use('/auth', authRoutes);
router.use('/projects', projectRoutes);

export default router;
