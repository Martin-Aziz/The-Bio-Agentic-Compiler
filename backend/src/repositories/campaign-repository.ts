import type { Campaign, CampaignResult } from '../../../common/types/domain';
import { NotFoundError } from '../models/domain-errors';

export interface CampaignRepository {
  save(campaign: Campaign): Promise<Campaign>;
  findById(id: string): Promise<Campaign>;
  findAll(): Promise<Campaign[]>;
  saveResults(results: CampaignResult[]): Promise<CampaignResult[]>;
  findResults(campaignId: string): Promise<CampaignResult[]>;
  clear(): void;
}

export class InMemoryCampaignRepository implements CampaignRepository {
  private readonly campaigns = new Map<string, Campaign>();
  private readonly results = new Map<string, CampaignResult[]>();

  public async save(campaign: Campaign): Promise<Campaign> {
    this.campaigns.set(campaign.id, structuredClone(campaign));
    return structuredClone(campaign);
  }

  public async findById(id: string): Promise<Campaign> {
    const campaign = this.campaigns.get(id);
    if (!campaign) {
      throw new NotFoundError('Campaign');
    }
    return structuredClone(campaign);
  }

  public async findAll(): Promise<Campaign[]> {
    return Array.from(this.campaigns.values()).map((campaign) => structuredClone(campaign));
  }

  public async saveResults(results: CampaignResult[]): Promise<CampaignResult[]> {
    for (const result of results) {
      const existingResults = this.results.get(result.campaignId) ?? [];
      this.results.set(result.campaignId, [...existingResults, structuredClone(result)]);
    }
    return results.map((result) => structuredClone(result));
  }

  public async findResults(campaignId: string): Promise<CampaignResult[]> {
    return (this.results.get(campaignId) ?? []).map((result) => structuredClone(result));
  }

  public clear(): void {
    this.campaigns.clear();
    this.results.clear();
  }
}
