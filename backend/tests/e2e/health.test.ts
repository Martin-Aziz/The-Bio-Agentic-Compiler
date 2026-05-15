import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../../src/app';

describe('Deployment smoke checks', () => {
  it('reports readiness from /health', async () => {
    const { app } = createApp();
    const response = await request(app).get('/health').expect(200);

    expect(response.body.status).toBe('ok');
    expect(response.body.checks.api).toBe('ok');
  });

  it('exposes prometheus text metrics', async () => {
    const { app } = createApp();
    const response = await request(app).get('/metrics').expect(200);

    expect(response.text).toContain('nucleus_api_up 1');
  });
});
