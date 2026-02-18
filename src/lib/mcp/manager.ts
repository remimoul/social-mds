import { MCPClient, type MCPServerConfig } from "./client";
import serverConfig from "@/config/mcp-servers.json";

export class MCPManager {
  private static instance: MCPManager;
  private readonly clients: Map<string, MCPClient> = new Map();

  private constructor() {
    this.initializeClients();
  }

  public static getInstance(): MCPManager {
    if (!MCPManager.instance) {
      MCPManager.instance = new MCPManager();
    }
    return MCPManager.instance;
  }

  private initializeClients() {
    const servers: MCPServerConfig[] = serverConfig.servers;
    for (const config of servers) {
      if (config.enabled) {
        // Resolve environment variables if they are strings like 'process.env.VAR'
        const resolvedEnv = { ...config.env };
        for (const key in resolvedEnv) {
          if (typeof resolvedEnv[key] === 'string' && resolvedEnv[key].startsWith('process.env.')) {
            const envVarName = resolvedEnv[key].replace('process.env.', '');
            resolvedEnv[key] = process.env[envVarName] || '';
          }
        }

        const resolvedConfig = { ...config, env: resolvedEnv };
        this.clients.set(config.id, new MCPClient(resolvedConfig));
      }
    }
  }

  async getAllTools() {
    const allTools = [];
    for (const client of this.clients.values()) {
      try {
        const { tools } = await client.listTools();
        allTools.push(
          ...tools.map((tool) => ({
            ...tool,
            serverId: client.id,
            serverName: client.name,
          })),
        );
      } catch (error) {
        console.error(`Failed to fetch tools from ${client.name}:`, error);
      }
    }
    return allTools;
  }

  async executeTool(serverId: string, toolName: string, args: any) {
    const client = this.clients.get(serverId);
    if (!client) {
      throw new Error(`Server with id ${serverId} not found or not enabled.`);
    }
    return await client.callTool(toolName, args);
  }

  getServerStatus() {
    const servers = serverConfig.servers.map((config) => ({
      ...config,
      isConnected: this.clients.has(config.id),
    }));
    return servers;
  }
}
