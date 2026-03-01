# Renderly Monorepo

A high-performance, full-stack monorepo featuring a **Vite + React** frontend and a **Hono + Drizzle** backend.

## Project Structure

- **[client/](./client)**: React 19 frontend with Vite, Tailwind CSS v4, and a custom file-based routing system.
- **[server/](./server)**: Modular monolithic REST API built with Hono, Drizzle ORM, and PostgreSQL.

## Quick Start

### 1. Prerequisites
Ensure you have [pnpm](https://pnpm.io/) installed globally:
```bash
npm install -g pnpm
```

### 2. Installation
Install dependencies for the entire workspace from the root:
```bash
pnpm install
```

### 3. Development
You can start both services or individual ones from the root:
```bash
pnpm dev:client   # Start React frontend
pnpm dev:server   # Start Hono backend
```

## Global Commands

This monorepo uses centralized tooling for consistency.

| Command | Description |
| :--- | :--- |
| `pnpm format` | Run Prettier on the entire project |
| `pnpm format:client` | Format only the client files |
| `pnpm format:server` | Format only the server files |
| `pnpm lint:client` | Lint the client package |
| `pnpm lint:server` | Lint the server package |

## Code Quality & Git Hooks

We use **Husky** and **lint-staged** to ensure code quality before every commit.
- **Pre-commit**: Automatically runs ESLint and Prettier on staged files only.
- **Centralized Config**: Prettier and ESLint are managed at the root level for consistency.

## Sub-Package Documentation

For detailed information on architecture and specific features, refer to the individual READMEs:
- [Client Documentation](./client/README.md) - Routing, State Management, Styling.
- [Server Documentation](./server/README.md) - Architecture Layers, Database, API Endpoints.

---
Created by [Joe Kier Hagos](https://github.com/jokerhgs) &copy; 2026.
