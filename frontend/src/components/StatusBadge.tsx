import type { ReactElement } from 'react';
import type { CampaignStatus } from '../../../common/types/domain';

const labels: Record<CampaignStatus, string> = {
  draft: 'Draft',
  compiled: 'Compiled',
  biosafety_passed: 'Biosafety passed',
  dispatched: 'Dispatched',
  completed: 'Completed',
  failed: 'Failed'
};

export const StatusBadge = ({ status }: { status: CampaignStatus }): ReactElement => (
  <span className={`status status-${status}`}>{labels[status]}</span>
);
