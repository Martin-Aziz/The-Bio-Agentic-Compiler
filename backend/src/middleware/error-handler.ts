import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { AuthenticationError, ForbiddenTransitionError, NotFoundError } from '../models/domain-errors';
import { logger } from '../utils/logger';

export const errorHandler = (
  error: unknown,
  request: Request,
  response: Response,
  next: NextFunction
): void => {
  void next;
  logger.error({ error, correlationId: request.correlationId }, 'request failed');

  if (error instanceof ZodError) {
    response.status(400).json({ error: 'Invalid request body' });
    return;
  }
  if (error instanceof AuthenticationError) {
    response.status(401).json({ error: 'Invalid credentials' });
    return;
  }
  if (error instanceof NotFoundError) {
    response.status(404).json({ error: error.message });
    return;
  }
  if (error instanceof ForbiddenTransitionError) {
    response.status(409).json({ error: error.message });
    return;
  }
  response.status(500).json({ error: 'Unexpected server error' });
};
