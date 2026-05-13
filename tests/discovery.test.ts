import { describe, it, expect, vi } from 'vitest';
import { discoverEngines } from '../src/discovery';
import axios from 'axios';

vi.mock('axios');
const mockedAxios = axios as any;

describe('discovery', () => {
  it('should identify engines from SearXNG response', async () => {
    mockedAxios.get.mockResolvedValue({
      data: {
        engines: [{ name: 'web' }, { name: 'images' }]
      }
    });

    const engines = await discoverEngines('http://localhost:8080');
    expect(engines).toEqual(['web', 'images']);
  });
});
