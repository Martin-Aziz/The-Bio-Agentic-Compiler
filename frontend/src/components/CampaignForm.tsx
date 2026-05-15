import { FlaskConical } from 'lucide-react';
import type { ReactElement } from 'react';
import { useState } from 'react';
import type { CampaignCreateInput } from '../../../common/schemas/campaign';
import { campaignCreateSchema } from '../../../common/schemas/campaign';

interface CampaignFormProps {
  onCreate(input: CampaignCreateInput): void;
  isCreating: boolean;
}

export const CampaignForm = ({ onCreate, isCreating }: CampaignFormProps): ReactElement => {
  const [form, setForm] = useState<CampaignCreateInput>({
    name: 'CelA thermal optimization',
    objective: 'Optimize CelA cellulase for higher activity at 60C while preserving neutral pH performance.',
    target: 'CelA',
    autonomyLevel: 3
  });
  const validation = campaignCreateSchema.safeParse(form);

  return (
    <form
      className="campaign-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (validation.success) onCreate(validation.data);
      }}
    >
      <div className="section-title">
        <FlaskConical aria-hidden="true" />
        <h2>New DBTL Campaign</h2>
      </div>
      <label>
        Campaign name
        <input
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
        />
      </label>
      <label>
        Biological target
        <input
          value={form.target}
          onChange={(event) => setForm({ ...form, target: event.target.value })}
        />
      </label>
      <label>
        Hypothesis
        <textarea
          value={form.objective}
          onChange={(event) => setForm({ ...form, objective: event.target.value })}
        />
      </label>
      <label>
        Progressive autonomy
        <input
          type="range"
          min="1"
          max="5"
          value={form.autonomyLevel}
          onChange={(event) =>
            setForm({ ...form, autonomyLevel: Number(event.target.value) as 1 | 2 | 3 | 4 | 5 })
          }
        />
        <span className="caption">Level {form.autonomyLevel}: supervised autonomous execution</span>
      </label>
      <button className="primary-button" disabled={!validation.success || isCreating}>
        Compile Campaign
      </button>
    </form>
  );
};
