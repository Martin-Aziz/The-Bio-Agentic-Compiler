import type { NextFunction, Request, Response } from 'express';
import { createId } from '../utils/id';

declare module 'express-serve-static-core' {
  interface Request {
    correlationId: string;
  }
}

export const requestContext = (request: Request, response: Response, next: NextFunction): void => {
  const correlationId = request.header('x-correlation-id') ?? createId();
  request.correlationId = correlationId;
  response.setHeader('x-correlation-id', correlationId);
  next();
};
