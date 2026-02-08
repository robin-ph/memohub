import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import fs from "fs";

/**
 * VMA MCP Server: The Agent-Native Gateway to MemoHub
 */
const server = new Server({
    name: "vma-nexus",
    version: "1.0.0",
}, {
    capabilities: {
        tools: {},
    },
});

server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: "get_memory",
                description: "Retrieve vectorized project logic and debug shards for a given project",
                inputSchema: {
                    type: "object",
                    properties: {
                        projectId: { type: "string" },
                    },
                    required: ["projectId"],
                },
            },
            {
                name: "search_vaccines",
                description: "Search for debug shards (vaccines) matching an error stack trace",
                inputSchema: {
                    type: "object",
                    properties: {
                        errorStack: { type: "string" },
                    },
                },
            }
        ],
    };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;

    if (name === "get_memory") {
        if (fs.existsSync("../../../data/auto-scanned.memo.json")) {
            const data = fs.readFileSync("../../../data/auto-scanned.memo.json", "utf8");
            return { content: [{ type: "text", text: data }] };
        }
        return { content: [{ type: "text", text: "No memory found for this project." }], isError: true };
    }

    return {
        content: [{ type: "text", text: `Tool ${name} not implemented in MVP.` }],
        isError: true,
    };
});

const transport = new StdioServerTransport();
await server.connect(transport);
console.error("VMA MCP Server running on stdio");
