import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { discoverEngines } from "./discovery.js";
import { executeSearch } from "./search.js";

const SEARXNG_URL = process.env.SEARXNG_URL || "http://localhost:8080";

const server = new Server(
  {
    name: "searxng-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

async function initialize() {
  try {
    const engines = await discoverEngines(SEARXNG_URL);

    server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: engines.map((engine) => ({
        name: `searxng_search_${engine}`,
        description: `Search SearXNG using the ${engine} engine`,
        inputSchema: {
          type: "object",
          properties: {
            query: { type: "string", description: "The search query" },
          },
          required: ["query"],
        },
      })),
    }));

    server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;
      const engine = name.replace("searxng_search_", "");
      const query = args?.query as string;

      if (!query) {
        throw new Error("Missing query argument");
      }

      const results = await executeSearch(SEARXNG_URL, engine, query);
      return {
        content: [{ type: "text", text: results }],
      };
    });

    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("SearXNG MCP Server running");
  } catch (error) {
    console.error("Failed to start SearXNG MCP Server:", error);
    process.exit(1);
  }
}

initialize();
