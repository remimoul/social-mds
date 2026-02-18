"use client";

import { useState, useEffect } from "react";

interface ServerStatus {
  id: string;
  name: string;
  url: string;
  enabled: boolean;
  isConnected: boolean;
}

interface Tool {
  name: string;
  description?: string;
  inputSchema: any;
  serverId: string;
  serverName: string;
}

export default function MCPSettingsPage() {
  const [servers, setServers] = useState<ServerStatus[]>([]);
  const [tools, setTools] = useState<Tool[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const toolsRes = await fetch("/api/mcp/tools");
        const toolsData = await toolsRes.json();
        if (toolsData.tools) {
          setTools(toolsData.tools);
        }
        
        // In a real app, we'd have an API to get the server status
        // For now, let's derive it from the tools or just mock it
        setServers([
            { id: 'github-mcp', name: 'GitHub MCP', url: 'https://mcp-server-github.vercel.app/sse', enabled: true, isConnected: true }
        ]);
      } catch (error) {
        console.error("Failed to load MCP settings", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="p-8 font-sans">
      <h1 className="text-3xl font-bold mb-6">MCP Server Settings</h1>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Servers</h2>
        <div className="grid gap-4">
          {servers.map((server) => (
            <div key={server.id} className="border p-4 rounded-lg flex justify-between items-center bg-white shadow-sm">
              <div>
                <h3 className="font-medium text-lg">{server.name}</h3>
                <p className="text-gray-500 text-sm">{server.url}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-2 py-1 rounded text-xs font-bold ${server.isConnected ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {server.isConnected ? 'CONNECTED' : 'DISCONNECTED'}
                </span>
                <span className={`px-2 py-1 rounded text-xs font-bold ${server.enabled ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>
                  {server.enabled ? 'ENABLED' : 'DISABLED'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Discovered Tools ({tools.length})</h2>
        {loading ? (
          <p>Loading tools...</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {tools.map((tool, idx) => (
              <div key={`${tool.serverId}-${tool.name}-${idx}`} className="border p-4 rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-blue-600 font-mono">{tool.name}</h3>
                  <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 uppercase tracking-wider">{tool.serverName}</span>
                </div>
                {tool.description && <p className="text-gray-700 text-sm mb-3 line-clamp-2">{tool.description}</p>}
                <div className="mt-2">
                    <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Parameters</p>
                    <pre className="text-[11px] bg-gray-50 p-2 rounded overflow-x-auto border border-gray-100">
                        {JSON.stringify(tool.inputSchema.properties, null, 2)}
                    </pre>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
