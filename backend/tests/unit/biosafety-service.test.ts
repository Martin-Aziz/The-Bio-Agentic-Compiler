import { describe, expect, it } from 'vitest';
import type { Variant } from '../../../common/types/domain';
import { BiosafetyService } from '../../src/services/biosafety-service';

describe('BiosafetyService', () => {
  it('clears variants that do not contain denied motifs', () => {
    const service = new BiosafetyService();
    const findings = service.screen([variant('ATGCATGCATGC')]);

    expect(findings[0]?.status).toBe('cleared');
    expect(findings[0]?.sequenceHash).toHaveLength(64);
  });

  it('blocks variants that contain denied motifs', () => {
    const service = new BiosafetyService();
    const findings = service.screen([variant('CCCAAAAAAATTTTTTTGGG')]);

    expect(service.hasBlockingFinding(findings)).toBe(true);
    expect(findings[0]?.reason).toContain('denied motif');
  });
});

const variant = (sequence: string): Variant => ({
  id: '00000000-0000-4000-8000-000000000099',
  name: 'risk-check',
  sequence,
  predictedActivity: 80,
  confidence: 90
});
