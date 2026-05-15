import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { describe, expect, it, vi } from 'vitest';
import { App } from '../src/pages/App';

describe('App', () => {
  it('renders the autonomous DBTL workspace', () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ accessToken: 'token', campaigns: [] })
      })
    );
    const queryClient = new QueryClient();

    render(
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    );

    expect(screen.getByText('Autonomous DBTL workspace')).toBeInTheDocument();
    expect(screen.getByText('New DBTL Campaign')).toBeInTheDocument();
  });
});
