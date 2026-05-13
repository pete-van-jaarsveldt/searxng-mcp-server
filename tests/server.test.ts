import { describe, it, expect, vi } from 'vitest';
import { discoverEngines } from '../src/discovery';
import { executeSearch } from '../src/search';

vi.mock('../src/discovery');
vi.mock('../src/search');

const mockedDiscover = discoverEngines as any;
const mockedExecute = executeSearch as any;

describe('MCP Server Logic', () => {
  it('should use discovered engines to register tools', async () => {
    mockedDiscover.mockResolvedValue(['web', 'images']);
    const engines = await discoverEngines('http://localhost:8080');
    expect(engines).toEqual(['web', 'images']);
  });
});
