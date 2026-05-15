import { Router } from 'express';
import { campaignCreateSchema, resultIngestionSchema } from '../../../common/schemas/campaign';
import { validateBody } from '../middleware/validation';
import type { CampaignService } from '../services/campaign-service';

export const createCampaignRouter = (campaignService: CampaignService): Router => {
  const router = Router();

  router.get('/', async (_request, response, next) => {
    try {
      response.json({ campaigns: await campaignService.list() });
    } catch (error) {
      next(error);
    }
  });

  router.post('/', validateBody(campaignCreateSchema), async (request, response, next) => {
    try {
      const campaign = await campaignService.create(request.body, request.user!.id);
      response.status(201).json({ campaign });
    } catch (error) {
      next(error);
    }
  });

  router.get('/:campaignId', async (request, response, next) => {
    try {
      response.json(await campaignService.get(request.params.campaignId));
    } catch (error) {
      next(error);
    }
  });

  router.post('/:campaignId/compile', async (request, response, next) => {
    try {
      const campaign = await campaignService.compile(request.params.campaignId, request.user!.id);
      response.json({ campaign });
    } catch (error) {
      next(error);
    }
  });

  router.post('/:campaignId/biosafety/approve', async (request, response, next) => {
    try {
      const campaign = await campaignService.approveBiosafety(
        request.params.campaignId,
        request.user!.id
      );
      response.json({ campaign });
    } catch (error) {
      next(error);
    }
  });

  router.post('/:campaignId/dispatch', async (request, response, next) => {
    try {
      const campaign = await campaignService.dispatch(request.params.campaignId, request.user!.id);
      response.json({ campaign });
    } catch (error) {
      next(error);
    }
  });

  router.post('/results', validateBody(resultIngestionSchema), async (request, response, next) => {
    try {
      const results = await campaignService.ingestResults(request.body, request.user!.id);
      response.status(201).json({ results });
    } catch (error) {
      next(error);
    }
  });

  return router;
};
