import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { UseMutationResult, UseQueryResult } from '@tanstack/react-query';
import type { CampaignCreateInput, ResultIngestionInput } from '../../../common/schemas/campaign';
import type { Campaign } from '../../../common/types/domain';
import { apiClient } from '../services/api-client';

export const useCampaigns = (): UseQueryResult<Campaign[]> =>
  useQuery({
    queryKey: ['campaigns'],
    queryFn: () => apiClient.listCampaigns()
  });

export const useCreateCampaign = (): UseMutationResult<Campaign, Error, CampaignCreateInput> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CampaignCreateInput) => apiClient.createCampaign(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['campaigns'] })
  });
};

export const useCampaignAction = (): UseMutationResult<
  Campaign,
  Error,
  { campaign: Campaign; action: string }
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ campaign, action }: { campaign: Campaign; action: string }) => {
      if (action === 'compile') return apiClient.compileCampaign(campaign.id);
      if (action === 'approve') return apiClient.approveBiosafety(campaign.id);
      if (action === 'dispatch') return apiClient.dispatchCampaign(campaign.id);
      if (action === 'complete') {
        return completeCampaign(campaign);
      }
      throw new Error(`Unsupported action ${action}`);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['campaigns'] })
  });
};

const completeCampaign = async (campaign: Campaign): Promise<Campaign> => {
  const input: ResultIngestionInput = {
    campaignId: campaign.id,
    measurements: campaign.variants.map((variant, index) => ({
      variantId: variant.id,
      activityScore: Math.min(100, variant.predictedActivity + (index % 3) * 2),
      temperatureCelsius: 60,
      ph: 7.1
    }))
  };
  await apiClient.ingestResults(input);
  return { ...campaign, status: 'completed' };
};
