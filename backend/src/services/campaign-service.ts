import type { CampaignCreateInput, ResultIngestionInput } from '../../../common/schemas/campaign';
import type { Campaign, CampaignResult } from '../../../common/types/domain';
import { assertCampaignTransition } from '../models/campaign-state';
import { ForbiddenTransitionError } from '../models/domain-errors';
import type { CampaignRepository } from '../repositories/campaign-repository';
import type { Clock } from '../utils/clock';
import { toIso } from '../utils/clock';
import { createId } from '../utils/id';
import type { AuditService } from './audit-service';
import type { BiosafetyService } from './biosafety-service';
import type { HardwareDispatcher } from './hardware-dispatcher';
import type { ProtocolCompiler } from './protocol-compiler';

export class CampaignService {
  public constructor(
    private readonly campaignRepository: CampaignRepository,
    private readonly protocolCompiler: ProtocolCompiler,
    private readonly biosafetyService: BiosafetyService,
    private readonly hardwareDispatcher: HardwareDispatcher,
    private readonly auditService: AuditService,
    private readonly clock: Clock
  ) {}

  public async create(input: CampaignCreateInput, actorId: string): Promise<Campaign> {
    const timestamp = toIso(this.clock.now());
    const campaign: Campaign = {
      id: createId(),
      name: input.name,
      objective: input.objective,
      target: input.target,
      autonomyLevel: input.autonomyLevel,
      status: 'draft',
      variants: [],
      protocol: [],
      biosafetyFindings: [],
      createdBy: actorId,
      createdAt: timestamp,
      updatedAt: timestamp
    };
    await this.auditService.record(actorId, 'campaign.created', 'campaign', campaign.id);
    return this.campaignRepository.save(campaign);
  }

  public async compile(campaignId: string, actorId: string): Promise<Campaign> {
    const campaign = await this.campaignRepository.findById(campaignId);
    assertCampaignTransition(campaign.status, 'compiled');
    const compiledProtocol = this.protocolCompiler.compile(campaign);
    const updatedCampaign = this.withUpdates(campaign, {
      status: 'compiled',
      variants: compiledProtocol.variants,
      protocol: compiledProtocol.commands
    });
    await this.auditService.record(actorId, 'campaign.compiled', 'campaign', campaign.id, {
      variantCount: compiledProtocol.variants.length
    });
    return this.campaignRepository.save(updatedCampaign);
  }

  public async approveBiosafety(campaignId: string, actorId: string): Promise<Campaign> {
    const campaign = await this.campaignRepository.findById(campaignId);
    assertCampaignTransition(campaign.status, 'biosafety_passed');
    const findings = this.biosafetyService.screen(campaign.variants);
    if (this.biosafetyService.hasBlockingFinding(findings)) {
      throw new ForbiddenTransitionError('Biosafety screening blocked dispatch');
    }
    const updatedCampaign = this.withUpdates(campaign, {
      status: 'biosafety_passed',
      biosafetyFindings: findings
    });
    await this.auditService.record(actorId, 'biosafety.approved', 'campaign', campaign.id, {
      findingCount: findings.length
    });
    return this.campaignRepository.save(updatedCampaign);
  }

  public async dispatch(campaignId: string, actorId: string): Promise<Campaign> {
    const campaign = await this.campaignRepository.findById(campaignId);
    assertCampaignTransition(campaign.status, 'dispatched');
    const receipt = await this.hardwareDispatcher.dispatch(campaign);
    const updatedCampaign = this.withUpdates(campaign, { status: 'dispatched' });
    await this.auditService.record(actorId, 'hardware.dispatched', 'campaign', campaign.id, {
      acceptedCommandCount: receipt.acceptedCommandCount
    });
    return this.campaignRepository.save(updatedCampaign);
  }

  public async ingestResults(input: ResultIngestionInput, actorId: string): Promise<CampaignResult[]> {
    const campaign = await this.campaignRepository.findById(input.campaignId);
    assertCampaignTransition(campaign.status, 'completed');
    const completedAt = toIso(this.clock.now());
    const results = input.measurements.map((measurement) => ({
      id: createId(),
      campaignId: input.campaignId,
      variantId: measurement.variantId,
      activityScore: measurement.activityScore,
      temperatureCelsius: measurement.temperatureCelsius,
      ph: measurement.ph,
      completedAt
    }));
    await this.campaignRepository.saveResults(results);
    await this.campaignRepository.save(this.withUpdates(campaign, { status: 'completed' }));
    await this.auditService.record(actorId, 'results.ingested', 'campaign', campaign.id, {
      measurementCount: results.length
    });
    return results;
  }

  public async list(): Promise<Campaign[]> {
    return this.campaignRepository.findAll();
  }

  public async get(campaignId: string): Promise<{ campaign: Campaign; results: CampaignResult[] }> {
    const campaign = await this.campaignRepository.findById(campaignId);
    const results = await this.campaignRepository.findResults(campaignId);
    return { campaign, results };
  }

  private withUpdates(campaign: Campaign, updates: Partial<Campaign>): Campaign {
    return {
      ...campaign,
      ...updates,
      updatedAt: toIso(this.clock.now())
    };
  }
}
