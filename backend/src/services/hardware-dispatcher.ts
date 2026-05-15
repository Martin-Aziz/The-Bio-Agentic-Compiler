import type { Campaign } from '../../../common/types/domain';

export interface DispatchReceipt {
  campaignId: string;
  deviceBatchId: string;
  acceptedCommandCount: number;
}

export class HardwareDispatcher {
  public async dispatch(campaign: Campaign): Promise<DispatchReceipt> {
    return {
      campaignId: campaign.id,
      deviceBatchId: `SILA2-${campaign.id.slice(0, 8).toUpperCase()}`,
      acceptedCommandCount: campaign.protocol.length
    };
  }
}
