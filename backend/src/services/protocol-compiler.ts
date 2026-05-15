import type { CampaignCreateInput } from '../../../common/schemas/campaign';
import type { ProtocolCommand, Variant } from '../../../common/types/domain';
import { createId } from '../utils/id';

export interface CompiledProtocol {
  variants: Variant[];
  commands: ProtocolCommand[];
}

const alphabet = ['A', 'T', 'G', 'C'] as const;

export class ProtocolCompiler {
  public compile(input: CampaignCreateInput): CompiledProtocol {
    const variants = this.createVariants(input);
    return {
      variants,
      commands: this.createCommands(variants, input)
    };
  }

  private createVariants(input: CampaignCreateInput): Variant[] {
    return Array.from({ length: 8 }, (_, index) => this.createVariant(input, index));
  }

  private createVariant(input: CampaignCreateInput, index: number): Variant {
    const objectiveSeed = input.objective.length + input.target.length + index;
    return {
      id: createId(),
      name: `${input.target.toUpperCase()}-${String(index + 1).padStart(2, '0')}`,
      sequence: this.createSequence(objectiveSeed),
      predictedActivity: 62 + ((objectiveSeed * 7) % 31),
      confidence: 72 + ((objectiveSeed * 5) % 24)
    };
  }

  private createSequence(seed: number): string {
    return Array.from({ length: 42 }, (_, position) => alphabet[(seed + position * 3) % alphabet.length]).join('');
  }

  private createCommands(variants: Variant[], input: CampaignCreateInput): ProtocolCommand[] {
    const synthesisCommands = variants.map((variant, index) => ({
      id: createId(),
      device: 'synthesizer' as const,
      action: 'synthesize_variant',
      parameters: {
        well: `A${index + 1}`,
        sequence: variant.sequence,
        reagentVolumeUl: 12
      }
    }));

    return [
      ...synthesisCommands,
      {
        id: createId(),
        device: 'incubator',
        action: 'incubate_plate',
        parameters: { temperatureCelsius: 60, durationMinutes: 45, objective: input.objective }
      },
      {
        id: createId(),
        device: 'plate_reader',
        action: 'read_activity',
        parameters: { wavelengthNm: 450, normalizeByBlank: true }
      }
    ];
  }
}
