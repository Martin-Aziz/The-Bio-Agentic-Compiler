import type { NextFunction, Request, Response } from 'express';
import type { UserAccount } from '../../../common/types/domain';
import type { AuthService } from '../services/auth-service';

declare module 'express-serve-static-core' {
  interface Request {
    user?: UserAccount;
  }
}

export const requireAuthentication =
  (authService: AuthService) =>
  (request: Request, response: Response, next: NextFunction): void => {
    const token = extractBearerToken(request.header('authorization'));
    if (!token) {
      response.status(401).json({ error: 'Authentication required' });
      return;
    }

    try {
      request.user = authService.verifyAccessToken(token);
      next();
    } catch {
      response.status(401).json({ error: 'Authentication required' });
    }
  };

const extractBearerToken = (headerValue: string | undefined): string | null => {
  if (!headerValue?.startsWith('Bearer ')) {
    return null;
  }
  return headerValue.slice('Bearer '.length);
};
