# Design Document: SearXNG Dynamic MCP Server

## Overview
A lightweight, Dockerized Model Context Protocol (MCP) server that dynamically exposes SearXNG search capabilities as tools to an LLM (e.g., via llama.cpp web UI).

## Architecture
The server uses a "Discovery-on-Startup" pattern to ensure it is as comprehensive as possible without manual configuration.

### 1. Discovery Module
Upon startup, the server performs a probe request to the configured `SEARXNG_URL`. It inspects the available search engines (e.g., `web`, `images`, `news`, `science`) by checking the response structure of a test query.

### 2. Tool Registry
For every engine discovered during the probe phase, the server dynamically registers a corresponding MCP tool. 
- **Tool Name Format**: `searxng_search_<engine>`
- **Tool Arguments**: `query` (string)

### 3. Search Executor
Handles the execution of search requests:
- Performs HTTP GET requests to the SearXNG instance.
- Parses the JSON response.
- Transforms raw JSON into a structured, LLM-friendly Markdown format (Title, URL, Snippet).

### 4. Error Handling
- **Startup**: If `SEARXNG_URL` is unreachable, the server logs an error and terminates.
- **Runtime**: Handles HTTP errors (4xx, 5xx) and returns descriptive text to the LLM.
- **Empty Results**: Returns a standardized "No results found" message.

## Implementation Details

### Technology Stack
- **Language**: TypeScript
- **Runtime**: Node.js (v20)
- **SDK**: `@modelcontextprotocol/sdk`
- **HTTP Client**: `axios` or native `fetch`
- **Containerization**: Docker (using `node:20-alpine`)

### Environment Variables
- `SEARXNG_URL`: The base URL of the SearXNG instance (e.g., `http://192.168.50.96:8080`).

### Docker Configuration
- **Base Image**: `node:20-alpine`
- **Build Stage**: Multi-stage build (Build in `node:20` $\rightarrow$ Run in `node:20-alpine`) to keep the final image size minimal.
- **Port**: No internal ports need to be exposed as it communicates via STDIO.

## Success Criteria
- The container starts and successfully identifies engines from the provided IP.
- The `searxng_search_web` tool is visible in the MCP client.
- Performing a search via the tool returns valid Markdown results.
- Adding/removing engines in SearXNG is reflected after a container restart.
