import type { BiosafetyFinding, Variant } from '../../../common/types/domain';
import { sha256 } from '../utils/hash';

const blockedMotifs = ['AAAAAAATTTTTTT', 'GGGGGGCCCCCC'];

export class BiosafetyService {
  public screen(variants: Variant[]): BiosafetyFinding[] {
    return variants.map((variant) => this.screenVariant(variant));
  }

  public hasBlockingFinding(findings: BiosafetyFinding[]): boolean {
    return findings.some((finding) => finding.status === 'blocked');
  }

  private screenVariant(variant: Variant): BiosafetyFinding {
    const blockedMotif = blockedMotifs.find((motif) => variant.sequence.includes(motif));
    return {
      variantId: variant.id,
      sequenceHash: sha256(variant.sequence),
      status: blockedMotif ? 'blocked' : 'cleared',
      reason: blockedMotif ? `Sequence contains denied motif ${blockedMotif}` : 'No denied motif detected'
    };
  }
}
