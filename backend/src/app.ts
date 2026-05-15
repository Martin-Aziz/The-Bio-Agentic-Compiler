import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { createAuditRouter } from './api/audit-routes';
import { createAuthRouter } from './api/auth-routes';
import { createCampaignRouter } from './api/campaign-routes';
import { createHealthRouter } from './api/health-routes';
import { requireAuthentication } from './middleware/authentication';
import { errorHandler } from './middleware/error-handler';
import { requestContext } from './middleware/request-context';
import { InMemoryAuditRepository } from './repositories/audit-repository';
import { InMemoryCampaignRepository } from './repositories/campaign-repository';
import { InMemoryUserRepository } from './repositories/user-repository';
import { AuditService } from './services/audit-service';
import { AuthService } from './services/auth-service';
import { BiosafetyService } from './services/biosafety-service';
import { CampaignService } from './services/campaign-service';
import { HardwareDispatcher } from './services/hardware-dispatcher';
import { ProtocolCompiler } from './services/protocol-compiler';
import { systemClock } from './utils/clock';

export interface AppDependencies {
  campaignRepository: InMemoryCampaignRepository;
  auditRepository: InMemoryAuditRepository;
  authService: AuthService;
  campaignService: CampaignService;
}

export const createApp = (): { app: express.Express; dependencies: AppDependencies } => {
  const campaignRepository = new InMemoryCampaignRepository();
  const auditRepository = new InMemoryAuditRepository();
  const userRepository = new InMemoryUserRepository();
  const auditService = new AuditService(auditRepository, systemClock);
  const authService = new AuthService(
    userRepository,
    process.env.JWT_SECRET ?? 'development-secret-with-more-than-32-chars'
  );
  const campaignService = new CampaignService(
    campaignRepository,
    new ProtocolCompiler(),
    new BiosafetyService(),
    new HardwareDispatcher(),
    auditService,
    systemClock
  );
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: process.env.WEB_ORIGIN ?? 'http://localhost:5173', credentials: true }));
  app.use(express.json({ limit: '1mb' }));
  app.use(cookieParser());
  app.use(requestContext);
  app.use('/api/v1/auth', rateLimit({ windowMs: 60_000, limit: 5 }), createAuthRouter(authService));
  app.use(createHealthRouter());
  app.use('/api/v1/campaigns', requireAuthentication(authService), createCampaignRouter(campaignService));
  app.use('/api/v1/audit', requireAuthentication(authService), createAuditRouter(auditService));
  app.use(errorHandler);

  return {
    app,
    dependencies: {
      campaignRepository,
      auditRepository,
      authService,
      campaignService
    }
  };
};
