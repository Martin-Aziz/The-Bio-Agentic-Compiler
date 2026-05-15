import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../../src/app';

describe('NUCLEUS-OS API campaign flow', () => {
  it('executes login through campaign completion', async () => {
    const { app } = createApp();
    const login = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'scientist@nucleus.local', password: 'NucleusPass123' })
      .expect(200);
    const token = login.body.accessToken as string;

    const created = await request(app)
      .post('/api/v1/campaigns')
      .set('authorization', `Bearer ${token}`)
      .send({
        name: 'CelA optimization',
        objective: 'Optimize CelA cellulase for high activity at 60C.',
        target: 'CelA',
        autonomyLevel: 3
      })
      .expect(201);

    const campaignId = created.body.campaign.id as string;
    const compiled = await request(app)
      .post(`/api/v1/campaigns/${campaignId}/compile`)
      .set('authorization', `Bearer ${token}`)
      .expect(200);
    expect(compiled.body.campaign.variants).toHaveLength(8);

    await request(app)
      .post(`/api/v1/campaigns/${campaignId}/biosafety/approve`)
      .set('authorization', `Bearer ${token}`)
      .expect(200);
    await request(app)
      .post(`/api/v1/campaigns/${campaignId}/dispatch`)
      .set('authorization', `Bearer ${token}`)
      .expect(200);

    const variantId = compiled.body.campaign.variants[0].id as string;
    await request(app)
      .post('/api/v1/campaigns/results')
      .set('authorization', `Bearer ${token}`)
      .send({
        campaignId,
        measurements: [{ variantId, activityScore: 88, temperatureCelsius: 60, ph: 7.2 }]
      })
      .expect(201);

    const fetched = await request(app)
      .get(`/api/v1/campaigns/${campaignId}`)
      .set('authorization', `Bearer ${token}`)
      .expect(200);
    expect(fetched.body.campaign.status).toBe('completed');
    expect(fetched.body.results).toHaveLength(1);
  });

  it('rejects unauthenticated campaign access', async () => {
    const { app } = createApp();
    await request(app).get('/api/v1/campaigns').expect(401);
  });
});
