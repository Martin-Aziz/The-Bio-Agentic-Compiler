import { describe, expect, it } from 'vitest';
import { assertCampaignTransition } from '../../src/models/campaign-state';
import { ForbiddenTransitionError } from '../../src/models/domain-errors';

describe('Campaign state machine', () => {
  it('allows the intended DBTL lifecycle transitions', () => {
    expect(() => assertCampaignTransition('draft', 'compiled')).not.toThrow();
    expect(() => assertCampaignTransition('compiled', 'biosafety_passed')).not.toThrow();
    expect(() => assertCampaignTransition('biosafety_passed', 'dispatched')).not.toThrow();
    expect(() => assertCampaignTransition('dispatched', 'completed')).not.toThrow();
  });

  it('rejects dispatch before biosafety approval', () => {
    expect(() => assertCampaignTransition('compiled', 'dispatched')).toThrow(ForbiddenTransitionError);
  });
});
