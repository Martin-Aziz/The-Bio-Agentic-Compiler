import { Router } from 'express';
import { loginSchema } from '../../../common/schemas/auth';
import type { AuthService } from '../services/auth-service';
import { validateBody } from '../middleware/validation';

export const createAuthRouter = (authService: AuthService): Router => {
  const router = Router();

  router.post('/login', validateBody(loginSchema), async (request, response, next) => {
    try {
      const tokens = await authService.login(request.body);
      response.cookie('refresh_token', tokens.refreshToken, {
        httpOnly: true,
        sameSite: 'strict',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 7 * 24 * 60 * 60 * 1000
      });
      response.json(tokens);
    } catch (error) {
      next(error);
    }
  });

  return router;
};
