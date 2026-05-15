import type { AuditEvent } from '../../../common/types/domain';

export interface AuditRepository {
  record(event: AuditEvent): Promise<AuditEvent>;
  findAll(): Promise<AuditEvent[]>;
  clear(): void;
}

export class InMemoryAuditRepository implements AuditRepository {
  private readonly events: AuditEvent[] = [];

  public async record(event: AuditEvent): Promise<AuditEvent> {
    this.events.push(structuredClone(event));
    return structuredClone(event);
  }

  public async findAll(): Promise<AuditEvent[]> {
    return this.events.map((event) => structuredClone(event));
  }

  public clear(): void {
    this.events.length = 0;
  }
}
