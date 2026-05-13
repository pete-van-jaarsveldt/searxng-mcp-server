import axios from 'axios';

export async function executeSearch(baseUrl: string, engine: string, query:string): Promise<string> {
  const response = await axios.get(`${baseUrl}/search`, {
    params: { q: query, format: 'json', engine }
  });

  const results = response.data.results || [];
  if (results.length === 0) return "No results found.";

  return results.map((r: any) => 
    `### ${r.title}\n[${r.url}](${r.url})\n${r.content || r.snippet || ''}`
  ).join('\n\n');
}
