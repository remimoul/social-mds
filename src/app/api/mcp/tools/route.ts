import { NextResponse } from "next/server";
import { MCPManager } from "@/lib/mcp/manager";

export async function GET() {
  try {
    const manager = MCPManager.getInstance();
    const tools = await manager.getAllTools();
    return NextResponse.json({ tools });
  } catch (error) {
    console.error("MCP Tools API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch MCP tools" },
      { status: 500 }
    );
  }
}
