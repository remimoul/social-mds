import 'server-only';
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { SSEClientTransport } from "@modelcontextprotocol/sdk/client/sse.js";
import { Transport } from "@modelcontextprotocol/sdk/shared/transport.js";

export interface MCPServerConfig {
  id: string;
  name: string;
  enabled: boolean;
  url?: string; // For SSE
  command?: string; // For Stdio (Docker)
  args?: string[]; // For Stdio
  env?: Record<string, string>; // For Stdio
}

export class MCPClient {
  private client: Client | null = null;
  private transport: Transport | null = null;
  private config: MCPServerConfig;

  constructor(config: MCPServerConfig) {
    this.config = config;
  }

  async connect() {
    if (this.client) return;

    try {
      if (this.config.command) {
        // Logic for Stdio (Docker) - only works on server
        this.transport = new StdioClientTransport({
          command: this.config.command,
          args: this.config.args || [],
          env: {
            ...Object.fromEntries(
              Object.entries(process.env).filter(([_, v]) => v !== undefined)
            ) as Record<string, string>,
            ...(this.config.env || {}),
          },
        });
      } else if (this.config.url) {
        // Logic for SSE (Remote)
        this.transport = new SSEClientTransport(new URL(this.config.url));
      } else {
        throw new Error(`Invalid configuration for server ${this.config.id}`);
      }

      this.client = new Client(
        {
          name: "social-mds-host",
          version: "1.0.0",
        },
        {
          capabilities: {},
        }
      );

      await this.client.connect(this.transport);
      console.log(`✅ Connected to MCP server: ${this.config.name} (${this.config.id})`);
    } catch (error) {
      console.error(`❌ Failed to connect to MCP server ${this.config.id}:`, error);
      this.client = null;
      this.transport = null;
      throw error;
    }
  }

  async listTools() {
    if (!this.client) await this.connect();
    return await this.client!.listTools();
  }

  async callTool(name: string, args: any) {
    if (!this.client) await this.connect();
    return await this.client!.callTool({
      name,
      arguments: args,
    });
  }

  async disconnect() {
    if (this.transport) {
      try {
        await this.transport.close();
      } catch (error) {
        console.error(`Error closing transport for ${this.config.id}:`, error);
      } finally {
        this.client = null;
        this.transport = null;
      }
    }
  }

  get id() {
    return this.config.id;
  }

  get name() {
    return this.config.name;
  }
}
