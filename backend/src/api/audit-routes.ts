import { Router } from 'express';
import type { AuditService } from '../services/audit-service';

export const createAuditRouter = (auditService: AuditService): Router => {
  const router = Router();

  router.get('/', async (_request, response, next) => {
    try {
      response.json({ events: await auditService.list() });
    } catch (error) {
      next(error);
    }
  });

  return router;
};
