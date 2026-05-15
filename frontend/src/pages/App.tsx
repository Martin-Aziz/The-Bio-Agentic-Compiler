import { Activity, ShieldCheck } from 'lucide-react';
import type { ReactElement } from 'react';
import { useEffect, useState } from 'react';
import { CampaignCard } from '../components/CampaignCard';
import { CampaignForm } from '../components/CampaignForm';
import { KpiRail } from '../components/KpiRail';
import { useCampaignAction, useCampaigns, useCreateCampaign } from '../hooks/use-campaigns';
import { apiClient } from '../services/api-client';

export const App = (): ReactElement => {
  const [authError, setAuthError] = useState('');
  const campaigns = useCampaigns();
  const createCampaign = useCreateCampaign();
  const campaignAction = useCampaignAction();

  useEffect(() => {
    apiClient
      .login('scientist@nucleus.local', 'NucleusPass123')
      .then(() => campaigns.refetch())
      .catch((error: unknown) => setAuthError(error instanceof Error ? error.message : 'Login failed'));
  }, []);

  return (
    <main className="app-shell">
      <aside className="sidebar" aria-label="NUCLEUS-OS navigation">
        <div className="brand">NUCLEUS-OS</div>
        <nav>
          <a className="active" href="#campaigns">
            Campaigns
          </a>
          <a href="#protocols">Protocols</a>
          <a href="#hardware">Hardware</a>
          <a href="#audit">Audit</a>
        </nav>
      </aside>
      <section className="workspace">
        <header className="workspace-header">
          <div>
            <span className="eyebrow">Bio-agentic compiler</span>
            <h1>Autonomous DBTL workspace</h1>
          </div>
          <div className="live-pill">
            <Activity aria-hidden="true" />
            API online
          </div>
        </header>
        {authError ? <div className="error-banner">{authError}</div> : null}
        <KpiRail campaigns={campaigns.data ?? []} />
        <div className="workspace-grid">
          <CampaignForm
            onCreate={(input) => createCampaign.mutate(input)}
            isCreating={createCampaign.isPending}
          />
          <section className="campaign-list" id="campaigns">
            <div className="section-title">
              <ShieldCheck aria-hidden="true" />
              <h2>Campaign Timeline</h2>
            </div>
            {campaigns.isLoading ? <p className="muted">Loading campaigns...</p> : null}
            {(campaigns.data ?? []).map((campaign) => (
              <CampaignCard
                key={campaign.id}
                campaign={campaign}
                isBusy={campaignAction.isPending}
                onAction={(selectedCampaign, action) =>
                  campaignAction.mutate({ campaign: selectedCampaign, action })
                }
              />
            ))}
            {campaigns.data?.length === 0 ? (
              <div className="empty-state">Your first autonomous DBTL cycle is one hypothesis away.</div>
            ) : null}
          </section>
        </div>
      </section>
    </main>
  );
};
