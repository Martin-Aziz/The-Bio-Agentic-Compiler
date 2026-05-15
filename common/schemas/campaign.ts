import { z } from 'zod';
import { AUTONOMY_LEVELS, CAMPAIGN_STATUSES } from '../constants/campaign-status';

export const campaignCreateSchema = z
  .object({
    name: z.string().trim().min(3).max(80),
    objective: z.string().trim().min(12).max(2000),
    target: z.string().trim().min(2).max(80),
    autonomyLevel: z.union([
      z.literal(AUTONOMY_LEVELS[0]),
      z.literal(AUTONOMY_LEVELS[1]),
      z.literal(AUTONOMY_LEVELS[2]),
      z.literal(AUTONOMY_LEVELS[3]),
      z.literal(AUTONOMY_LEVELS[4])
    ])
  })
  .strict();

export const campaignStatusSchema = z.union([
  z.literal(CAMPAIGN_STATUSES[0]),
  z.literal(CAMPAIGN_STATUSES[1]),
  z.literal(CAMPAIGN_STATUSES[2]),
  z.literal(CAMPAIGN_STATUSES[3]),
  z.literal(CAMPAIGN_STATUSES[4]),
  z.literal(CAMPAIGN_STATUSES[5])
]);

export const resultIngestionSchema = z
  .object({
    campaignId: z.string().uuid(),
    measurements: z
      .array(
        z
          .object({
            variantId: z.string().uuid(),
            activityScore: z.number().min(0).max(100),
            temperatureCelsius: z.number().min(4).max(120),
            ph: z.number().min(0).max(14)
          })
          .strict()
      )
      .min(1)
      .max(384)
  })
  .strict();

export type CampaignCreateInput = z.infer<typeof campaignCreateSchema>;
export type ResultIngestionInput = z.infer<typeof resultIngestionSchema>;
