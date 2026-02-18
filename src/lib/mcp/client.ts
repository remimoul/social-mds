import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

export interface MCPServerConfig {
  id: string;
  url: string;
  name: string;
  enabled: boolean;
}

export class MCPClient {
  private client: Client | null = null;
  private transport: StdioClientTransport | null = null;
  private readonly config: MCPServerConfig;

  constructor(config: MCPServerConfig) {
    this.config = config;
  }

  async connect() {
    if (this.client) return;

    this.transport = new StdioClientTransport({
      command: this.config.url,
    });
    this.client = new Client(
      {
        name: "social-mds-host",
        version: "1.0.0",
      },
      {
        capabilities: {},
      },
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
