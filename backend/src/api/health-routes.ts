import { Router } from 'express';

export const createHealthRouter = (): Router => {
  const router = Router();

  router.get('/health', (_request, response) => {
    response.json({
      status: 'ok',
      checks: {
        api: 'ok',
        database: 'in-memory-ready',
        cache: 'in-memory-ready'
      }
    });
  });

  router.get('/metrics', (_request, response) => {
    response.type('text/plain').send(['nucleus_api_up 1', 'nucleus_campaigns_active 0'].join('\n'));
  });

  return router;
};
