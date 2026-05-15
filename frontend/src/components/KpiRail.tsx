import type { ReactElement } from 'react';
import type { Campaign } from '../../../common/types/domain';

export const KpiRail = ({ campaigns }: { campaigns: Campaign[] }): ReactElement => {
  const completed = campaigns.filter((campaign) => campaign.status === 'completed').length;
  const active = campaigns.filter((campaign) => campaign.status !== 'completed').length;
  const variants = campaigns.reduce((total, campaign) => total + campaign.variants.length, 0);

  return (
    <section className="kpi-rail" aria-label="Campaign performance">
      <Kpi label="Active campaigns" value={String(active)} />
      <Kpi label="DBTL cycles completed" value={String(completed)} />
      <Kpi label="Variants tested" value={String(variants)} />
      <Kpi label="Estimated CRO hours saved" value={String(completed * 64)} />
    </section>
  );
};

const Kpi = ({ label, value }: { label: string; value: string }): ReactElement => (
  <div className="kpi-card">
    <span>{label}</span>
    <strong>{value}</strong>
  </div>
);
