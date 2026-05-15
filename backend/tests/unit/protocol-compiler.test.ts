import { describe, expect, it } from 'vitest';
import { ProtocolCompiler } from '../../src/services/protocol-compiler';

describe('ProtocolCompiler', () => {
  it('turns a hypothesis into variants and runnable protocol commands', () => {
    const compiler = new ProtocolCompiler();
    const compiled = compiler.compile({
      name: 'Thermal screen',
      objective: 'Optimize CelA cellulase for 60C activity.',
      target: 'CelA',
      autonomyLevel: 3
    });

    expect(compiled.variants).toHaveLength(8);
    expect(compiled.commands.length).toBeGreaterThan(8);
    expect(compiled.commands.at(-1)?.device).toBe('plate_reader');
  });
});
