import { Router } from 'express';

export const healthRouter = Router();

healthRouter.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'GIST Polytechnic Institute API is running',
    data: {
      status: 'ok',
      environment: process.env.NODE_ENV ?? 'development',
      uptime: Number(process.uptime().toFixed(2)),
      timestamp: new Date().toISOString(),
    },
  });
});
