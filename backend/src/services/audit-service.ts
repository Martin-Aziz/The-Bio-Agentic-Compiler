import type { AuditEvent } from '../../../common/types/domain';
import type { AuditRepository } from '../repositories/audit-repository';
import type { Clock } from '../utils/clock';
import { toIso } from '../utils/clock';
import { createId } from '../utils/id';

export class AuditService {
  public constructor(
    private readonly auditRepository: AuditRepository,
    private readonly clock: Clock
  ) {}

  public async record(
    actorId: string,
    action: string,
    resourceType: string,
    resourceId: string,
    metadata: Record<string, string | number | boolean> = {}
  ): Promise<AuditEvent> {
    return this.auditRepository.record({
      id: createId(),
      actorId,
      action,
      resourceType,
      resourceId,
      occurredAt: toIso(this.clock.now()),
      metadata
    });
  }

  public async list(): Promise<AuditEvent[]> {
    return this.auditRepository.findAll();
  }
}
