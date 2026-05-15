import { describe, expect, it } from 'vitest';
import { AuthenticationError } from '../../src/models/domain-errors';
import { InMemoryUserRepository } from '../../src/repositories/user-repository';
import { AuthService } from '../../src/services/auth-service';

describe('AuthService', () => {
  it('issues tokens for valid credentials', async () => {
    const service = new AuthService(new InMemoryUserRepository(), 'test-secret-with-more-than-32-characters');

    const tokens = await service.login({
      email: 'scientist@nucleus.local',
      password: 'NucleusPass123'
    });

    expect(tokens.accessToken).toContain('.');
    expect(service.verifyAccessToken(tokens.accessToken).email).toBe('scientist@nucleus.local');
  });

  it('rejects invalid credentials with a generic error', async () => {
    const service = new AuthService(new InMemoryUserRepository(), 'test-secret-with-more-than-32-characters');

    await expect(
      service.login({
        email: 'scientist@nucleus.local',
        password: 'wrong-password'
      })
    ).rejects.toThrow(AuthenticationError);
  });
});
