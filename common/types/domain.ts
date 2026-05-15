import type { AUTONOMY_LEVELS, CAMPAIGN_STATUSES } from '../constants/campaign-status';

export type CampaignStatus = (typeof CAMPAIGN_STATUSES)[number];
export type AutonomyLevel = (typeof AUTONOMY_LEVELS)[number];

export type UserRole = 'admin' | 'scientist' | 'viewer';

export interface UserAccount {
  id: string;
  email: string;
  role: UserRole;
}

export interface ProtocolCommand {
  id: string;
  device: 'synthesizer' | 'incubator' | 'plate_reader';
  action: string;
  parameters: Record<string, string | number | boolean>;
}

export interface Variant {
  id: string;
  name: string;
  sequence: string;
  predictedActivity: number;
  confidence: number;
}

export interface BiosafetyFinding {
  variantId: string;
  sequenceHash: string;
  status: 'cleared' | 'blocked';
  reason: string;
}

export interface Campaign {
  id: string;
  name: string;
  objective: string;
  target: string;
  autonomyLevel: AutonomyLevel;
  status: CampaignStatus;
  variants: Variant[];
  protocol: ProtocolCommand[];
  biosafetyFindings: BiosafetyFinding[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface CampaignResult {
  id: string;
  campaignId: string;
  variantId: string;
  activityScore: number;
  temperatureCelsius: number;
  ph: number;
  completedAt: string;
}

export interface AuditEvent {
  id: string;
  actorId: string;
  action: string;
  resourceType: string;
  resourceId: string;
  occurredAt: string;
  metadata: Record<string, string | number | boolean>;
}
