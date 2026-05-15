import type { CampaignStatus } from '../../../common/types/domain';
import { ForbiddenTransitionError } from './domain-errors';

const allowedTransitions: Record<CampaignStatus, CampaignStatus[]> = {
  draft: ['compiled', 'failed'],
  compiled: ['biosafety_passed', 'failed'],
  biosafety_passed: ['dispatched', 'failed'],
  dispatched: ['completed', 'failed'],
  completed: [],
  failed: []
};

export const assertCampaignTransition = (
  currentStatus: CampaignStatus,
  nextStatus: CampaignStatus
): void => {
  if (!allowedTransitions[currentStatus].includes(nextStatus)) {
    throw new ForbiddenTransitionError(`Cannot move campaign from ${currentStatus} to ${nextStatus}`);
  }
};
