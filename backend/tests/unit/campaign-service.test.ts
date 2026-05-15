import { describe, expect, it } from 'vitest';
import { InMemoryAuditRepository } from '../../src/repositories/audit-repository';
import { InMemoryCampaignRepository } from '../../src/repositories/campaign-repository';
import { AuditService } from '../../src/services/audit-service';
import { BiosafetyService } from '../../src/services/biosafety-service';
import { CampaignService } from '../../src/services/campaign-service';
import { HardwareDispatcher } from '../../src/services/hardware-dispatcher';
import { ProtocolCompiler } from '../../src/services/protocol-compiler';
import { systemClock } from '../../src/utils/clock';

describe('CampaignService', () => {
  it('records audit events as the campaign advances', async () => {
    const auditRepository = new InMemoryAuditRepository();
    const service = createService(auditRepository);
    const actorId = '00000000-0000-4000-8000-000000000001';

    const campaign = await service.create(
      {
        name: 'CelA audit run',
        objective: 'Optimize CelA cellulase for 60C activity.',
        target: 'CelA',
        autonomyLevel: 3
      },
      actorId
    );
    await service.compile(campaign.id, actorId);

    const events = await auditRepository.findAll();
    expect(events.map((event) => event.action)).toEqual(['campaign.created', 'campaign.compiled']);
  });
});

const createService = (auditRepository: InMemoryAuditRepository): CampaignService => {
  const auditService = new AuditService(auditRepository, systemClock);
  return new CampaignService(
    new InMemoryCampaignRepository(),
    new ProtocolCompiler(),
    new BiosafetyService(),
    new HardwareDispatcher(),
    auditService,
    systemClock
  );
};
