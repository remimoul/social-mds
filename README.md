# 🚀 JumpBoard (social-mds)

JumpBoard is a next-generation social network application built with **Next.js 16** and **TypeScript**. It's designed to be "AI-native," featuring deep integration with the **Model Context Protocol (MCP)** to allow seamless interaction between social data and AI agents.

## ✨ Features

- **Modern Social Experience:** A fast, responsive interface for social interactions.
- **MCP Native:** Built-in support for connecting to external MCP servers (GitHub, Notion, etc.).
- **AI-Ready:** Standardized API endpoints to expose social data to LLMs via MCP tools.
- **Developer-Centric:** Type-safe architecture using the latest React 19 and Next.js 16 patterns.
- **Performance First:** Linted and formatted with **Biome** for a clean, consistent codebase.

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **AI Protocol:** [Model Context Protocol (MCP) SDK](https://modelcontextprotocol.io/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Tooling:** [Biome](https://biomejs.dev/) (Linter & Formatter)

## 🔌 MCP Integration

JumpBoard v3 acts as an **MCP Host**. It can connect to multiple MCP servers via SSE (Server-Sent Events) to expand its capabilities.

### Managing Servers

You can manage your connected MCP servers directly through the dashboard:

1. Navigate to `/settings/mcp`.
2. View connected servers and their status.
3. Browse discovered tools and their input schemas.

### API Endpoints

- `GET /api/mcp/tools`: Lists all tools available from connected servers.
- `POST /api/mcp/execute`: Executes a specific tool on a connected server.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20+)
- [pnpm](https://pnpm.io/) (v10+)

### Installation

```bash
# Install dependencies
pnpm install

# Run the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

- `src/app/`: Next.js App Router (Pages & API routes).
- `src/lib/mcp/`: Core MCP client and manager logic.
- `src/config/`: Configuration files (e.g., `mcp-servers.json`).
- `public/`: Static assets.

## 📜 License

Private. All rights reserved.
