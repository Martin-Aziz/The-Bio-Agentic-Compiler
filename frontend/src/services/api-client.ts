import type { CampaignCreateInput, ResultIngestionInput } from '../../../common/schemas/campaign';
import type { AuditEvent, Campaign, CampaignResult } from '../../../common/types/domain';

interface LoginResponse {
  accessToken: string;
}

export class ApiClient {
  private accessToken = '';

  public async login(email: string, password: string): Promise<void> {
    const response = await this.request<LoginResponse>('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    this.accessToken = response.accessToken;
  }

  public async listCampaigns(): Promise<Campaign[]> {
    const response = await this.request<{ campaigns: Campaign[] }>('/api/v1/campaigns');
    return response.campaigns;
  }

  public async createCampaign(input: CampaignCreateInput): Promise<Campaign> {
    const response = await this.request<{ campaign: Campaign }>('/api/v1/campaigns', {
      method: 'POST',
      body: JSON.stringify(input)
    });
    return response.campaign;
  }

  public async compileCampaign(campaignId: string): Promise<Campaign> {
    return this.transitionCampaign(campaignId, 'compile');
  }

  public async approveBiosafety(campaignId: string): Promise<Campaign> {
    return this.transitionCampaign(campaignId, 'biosafety/approve');
  }

  public async dispatchCampaign(campaignId: string): Promise<Campaign> {
    return this.transitionCampaign(campaignId, 'dispatch');
  }

  public async ingestResults(input: ResultIngestionInput): Promise<CampaignResult[]> {
    const response = await this.request<{ results: CampaignResult[] }>('/api/v1/campaigns/results', {
      method: 'POST',
      body: JSON.stringify(input)
    });
    return response.results;
  }

  public async listAuditEvents(): Promise<AuditEvent[]> {
    const response = await this.request<{ events: AuditEvent[] }>('/api/v1/audit');
    return response.events;
  }

  private async transitionCampaign(campaignId: string, action: string): Promise<Campaign> {
    const response = await this.request<{ campaign: Campaign }>(
      `/api/v1/campaigns/${campaignId}/${action}`,
      { method: 'POST' }
    );
    return response.campaign;
  }

  private async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const response = await fetch(path, {
      ...init,
      credentials: 'include',
      headers: {
        'content-type': 'application/json',
        ...(this.accessToken ? { authorization: `Bearer ${this.accessToken}` } : {}),
        ...init.headers
      }
    });
    if (!response.ok) {
      const body = (await response.json().catch(() => ({ error: 'Request failed' }))) as {
        error?: string;
      };
      throw new Error(body.error ?? 'Request failed');
    }
    return (await response.json()) as T;
  }
}

export const apiClient = new ApiClient();
