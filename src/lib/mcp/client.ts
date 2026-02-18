import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { SSEClientTransport } from "@modelcontextprotocol/sdk/client/sse.js";

export interface MCPServerConfig {
  id: string;
  url: string;
  name: string;
  enabled: boolean;
}

export class MCPClient {
  private client: Client | null = null;
  private transport: SSEClientTransport | null = null;
  private config: MCPServerConfig;

  constructor(config: MCPServerConfig) {
    this.config = config;
  }

  async connect() {
    if (this.client) return;

    this.transport = new SSEClientTransport(new URL(this.config.url));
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
    console.log(`Connected to MCP server: ${this.config.name} (${this.config.id})`);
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
      await this.transport.close();
      this.client = null;
      this.transport = null;
    }
  }

  get id() {
    return this.config.id;
  }

  get name() {
    return this.config.name;
  }
}
