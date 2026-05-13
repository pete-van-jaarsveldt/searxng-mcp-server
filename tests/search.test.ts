import { describe, it, expect, vi } from 'vitest';
import { executeSearch } from '../src/search';
import axios from 'axios';

vi.mock('axios');
const mockedAxios = axios as any;

describe('search', () => {
  it('should format search results as markdown', async () => {
    mockedAxios.get.mockResolvedValue({
      data: {
        results: [
          { title: 'Result 1', url: 'http://1.com', content: 'Snippet 1' },
          { title: 'Result 2', url: 'http://2.com', content: 'Snippet 2' }
        ]
      }
    });

    const markdown = await executeSearch('http://localhost:8080', 'web', 'query');
    expect(markdown).toContain('### Result 1');
    expect(markdown).toContain('[http://1.com](http://1.com)');
    expect(markdown).toContain('Snippet 1');
  });
});
