import { CheckCircle2, Cpu, FileCheck2, Play, TestTube2 } from 'lucide-react';
import type { ReactElement } from 'react';
import type { Campaign } from '../../../common/types/domain';
import { StatusBadge } from './StatusBadge';

interface CampaignCardProps {
  campaign: Campaign;
  onAction(campaign: Campaign, action: string): void;
  isBusy: boolean;
}

export const CampaignCard = ({ campaign, onAction, isBusy }: CampaignCardProps): ReactElement => {
  const nextAction = getNextAction(campaign.status);
  const bestVariant = campaign.variants.reduce(
    (best, variant) => (!best || variant.predictedActivity > best.predictedActivity ? variant : best),
    campaign.variants[0]
  );

  return (
    <article className="campaign-card">
      <header>
        <div>
          <h3>{campaign.name}</h3>
          <p>{campaign.objective}</p>
        </div>
        <StatusBadge status={campaign.status} />
      </header>
      <div className="metric-grid">
        <Metric label="Variants" value={String(campaign.variants.length)} />
        <Metric label="Commands" value={String(campaign.protocol.length)} />
        <Metric label="Autonomy" value={`L${campaign.autonomyLevel}`} />
        <Metric label="Best score" value={bestVariant ? String(bestVariant.predictedActivity) : '-'} />
      </div>
      {campaign.biosafetyFindings.length > 0 ? (
        <div className="biosafety-strip">
          <FileCheck2 aria-hidden="true" />
          {campaign.biosafetyFindings.length} sequence hashes cleared for dispatch
        </div>
      ) : null}
      {bestVariant ? (
        <div className="reasoning-card">
          <strong>Hypothesis Agent · {bestVariant.confidence}% confidence</strong>
          <span>
            {bestVariant.name} is the lead because its predicted activity is{' '}
            {bestVariant.predictedActivity}/100 under the target condition.
          </span>
        </div>
      ) : null}
      {nextAction ? (
        <button className="secondary-button" disabled={isBusy} onClick={() => onAction(campaign, nextAction.id)}>
          {nextAction.icon}
          {nextAction.label}
        </button>
      ) : null}
    </article>
  );
};

const Metric = ({ label, value }: { label: string; value: string }): ReactElement => (
  <div className="metric">
    <span>{label}</span>
    <strong>{value}</strong>
  </div>
);

const getNextAction = (
  status: Campaign['status']
): { id: string; label: string; icon: ReactElement } | null => {
  if (status === 'draft') return { id: 'compile', label: 'Compile protocol', icon: <Cpu /> };
  if (status === 'compiled') return { id: 'approve', label: 'Approve biosafety', icon: <FileCheck2 /> };
  if (status === 'biosafety_passed') return { id: 'dispatch', label: 'Dispatch hardware', icon: <Play /> };
  if (status === 'dispatched') return { id: 'complete', label: 'Ingest plate results', icon: <TestTube2 /> };
  if (status === 'completed') return { id: '', label: 'Completed', icon: <CheckCircle2 /> };
  return null;
};
