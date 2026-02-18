import { type NextRequest, NextResponse } from "next/server";
import { MCPManager } from "@/lib/mcp/manager";

export async function POST(req: NextRequest) {
  try {
    const { serverId, toolName, arguments: toolArgs } = await req.json();

    if (!serverId || !toolName) {
      return NextResponse.json(
        { error: "Missing required parameters: serverId and toolName" },
        { status: 400 }
      );
    }

    const manager = MCPManager.getInstance();
    const result = await manager.executeTool(serverId, toolName, toolArgs || {});

    return NextResponse.json({ result });
  } catch (error: any) {
    console.error("MCP Execute API error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to execute MCP tool" },
      { status: 500 }
    );
  }
}
