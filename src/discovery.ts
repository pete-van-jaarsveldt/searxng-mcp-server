import axios from 'axios';
import { SearXNGEngine } from '../src/types';

export async function discoverEngines(baseUrl: string): Promise<string[]> {
  const response = await axios.get(`${baseUrl}/search?format=json`);
  return response.data.engines.map((e: any) => e.name);
}
